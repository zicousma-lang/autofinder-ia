"""Exercices pratiques : calculs, études de cas, diagnostic vibratoire, consignation."""
from __future__ import annotations

import random

import numpy as np
import pandas as pd
import streamlit as st

from contenu.cours import titre_module
from contenu.exercices import (ETAPES_CONSIGNATION, ETUDES_DE_CAS, GENERATEURS, est_correct, fr,
                               lire_nombre)
from core import calculs as k
from core import graphiques as g
from core import progression as prog


def _calculs() -> None:
    choix = st.selectbox("Type d'exercice", list(GENERATEURS), key="ex_type")
    if st.session_state.get("ex_type_actif") != choix or "ex_graine" not in st.session_state:
        st.session_state.ex_type_actif = choix
        st.session_state.ex_graine = random.randrange(10 ** 9)
        st.session_state.ex_corrige = False
    if st.button("🎲 Nouvel énoncé (nouvelles valeurs)"):
        st.session_state.ex_graine = random.randrange(10 ** 9)
        st.session_state.ex_corrige = False
        st.rerun()

    ex = GENERATEURS[choix](np.random.default_rng(st.session_state.ex_graine))
    graine = st.session_state.ex_graine
    with st.container(border=True):
        st.markdown(f"#### {ex['titre']}")
        st.caption(titre_module(ex["module"]))
        st.markdown(ex["enonce"])
        if ex.get("tableau"):
            st.dataframe(pd.DataFrame(ex["tableau"]), hide_index=True)

    with st.form(f"ex_form_{graine}"):
        st.markdown("**Vos réponses** (la virgule décimale est acceptée)")
        for i, q in enumerate(ex["questions"]):
            st.text_input(f"{q['label']}" + (f" ({q['unite']})" if q["unite"] else ""), key=f"ex_{graine}_{i}")
        verifier = st.form_submit_button("Vérifier", type="primary")

    if verifier:
        resultats = []
        for i, q in enumerate(ex["questions"]):
            saisie = lire_nombre(st.session_state.get(f"ex_{graine}_{i}", ""))
            resultats.append(est_correct(saisie, q["reponse"], q["tolerance"]))
        st.session_state.ex_resultats = resultats
        if not st.session_state.ex_corrige:
            prog.enregistrer_exercice(choix, ex["module"], all(resultats))
        st.session_state.ex_corrige = True

    if st.session_state.get("ex_corrige"):
        resultats = st.session_state.get("ex_resultats", [])
        for q, ok in zip(ex["questions"], resultats):
            attendu = f"{fr(q['reponse'], 2)} {q['unite']}".strip()
            (st.success if ok else st.error)(f"{'✅' if ok else '❌'} {q['label']} — valeur attendue : **{attendu}**")
        if resultats and all(resultats):
            st.success("Bravo, toutes les réponses sont justes !")
        with st.expander("📖 Correction détaillée", expanded=not all(resultats)):
            st.markdown(ex["correction"])


def _etudes_de_cas() -> None:
    st.markdown("Analysez chaque situation de terrain et posez un diagnostic.")
    for i, cas in enumerate(ETUDES_DE_CAS):
        with st.expander(f"Cas n° {i + 1} — {cas['titre']}  ·  {titre_module(cas['module'])}"):
            st.markdown(f"**Situation.** {cas['situation']}")
            choix = st.radio(cas["question"], cas["options"], index=None, key=f"cas_{i}")
            if st.button("Vérifier", key=f"cas_btn_{i}", disabled=choix is None):
                ok = cas["options"].index(choix) == cas["reponse"]
                st.session_state[f"cas_res_{i}"] = ok
                prog.enregistrer_exercice(f"Étude de cas : {cas['titre']}", cas["module"], ok)
            if f"cas_res_{i}" in st.session_state:
                if st.session_state[f"cas_res_{i}"]:
                    st.success(f"✅ Bon diagnostic. {cas['explication']}")
                else:
                    st.error(f"❌ Ce n'est pas la cause la plus probable. Réponse : "
                             f"**{cas['options'][cas['reponse']]}**. {cas['explication']}")


DIAGNOSTICS = {
    "balourd": {"balourd": 4.0},
    "desalignement": {"desalignement": 3.0},
    "desserrage": {"desserrage": 1.6},
    "roulement_be": {"roulement_be": 2.5},
    "engrenage": {"engrenage": 3.0},
    "electrique": {"electrique": 3.0},
}


def _diagnostic_vibratoire() -> None:
    st.markdown("Un défaut est caché dans cette machine. Analysez le **spectre** (et l'enveloppe si besoin) "
                "puis identifiez-le. *Astuce : repérez les multiples de la fréquence de rotation.*")
    nouvelle = st.button("🎲 Nouvelle machine mystère")
    if "diag" not in st.session_state or nouvelle:
        rnd = random.Random()
        st.session_state.diag = {"defaut": rnd.choice(list(DIAGNOSTICS)), "vitesse": rnd.choice([1000, 1480, 1800, 2950]),
                                 "graine": rnd.randrange(10 ** 6), "repondu": False}
        st.session_state.pop("diag_choix", None)
    d = st.session_state.diag
    t, s, frq, roul = k.signal_machine(d["vitesse"], DIAGNOSTICS[d["defaut"]], 0.15, graine=d["graine"])
    c1, c2, c3 = st.columns(3)
    c1.metric("Vitesse", f"{d['vitesse']} tr/min")
    c2.metric("Fréquence de rotation", f"{fr(frq)} Hz")
    c3.metric("Réducteur", "pignon de 23 dents")
    a, b = st.columns(2)
    env = a.toggle("Afficher le spectre d'enveloppe", key="diag_env")
    f_max = b.select_slider("Fréquence max affichée (Hz)", [200, 500, 1000, 2000, 4000], 1000, key="diag_fmax")
    st.plotly_chart(g.fig_signal_vibratoire(t, s, 8192.0, frq, roul, f_max=f_max, montrer_enveloppe=env),
                    config={"displaylogo": False})
    choix = st.radio("Quel est le défaut ?", list(k.DEFAUTS_VIBRATOIRES), index=None,
                     format_func=lambda c: k.DEFAUTS_VIBRATOIRES[c], key="diag_choix", horizontal=True)
    if st.button("Valider mon diagnostic", type="primary", disabled=choix is None):
        ok = choix == d["defaut"]
        if not d["repondu"]:
            prog.enregistrer_exercice("Diagnostic vibratoire", "vibrations", ok)
        d["repondu"] = True
        d["resultat"] = ok
    if d.get("repondu"):
        bon = k.DEFAUTS_VIBRATOIRES[d["defaut"]]
        indices = {
            "balourd": f"pic dominant à 1× ({fr(frq)} Hz).",
            "desalignement": f"pic 2× ({fr(2 * frq)} Hz) supérieur au 1×, avec 3×.",
            "desserrage": "série d'harmoniques 1× à 8× et sous-harmonique ½×.",
            "roulement_be": f"résonance vers 2,4 kHz ; l'enveloppe révèle BPFO = {fr(roul.bpfo, 1)} Hz et ses harmoniques.",
            "engrenage": f"pic à GMF = 23 × {fr(frq)} = {fr(23 * frq)} Hz avec bandes latérales à ± {fr(frq)} Hz.",
            "electrique": "pic à 100 Hz (2 × 50 Hz), indépendant de la vitesse de rotation.",
        }[d["defaut"]]
        (st.success if d["resultat"] else st.error)(
            f"{'✅ Exact' if d['resultat'] else '❌ Raté'} : il s'agissait de **{bon}** — {indices}")


def _consignation() -> None:
    st.markdown("Remettez dans l'ordre les **5 étapes de la consignation électrique** (NF C18-510).")
    melanger = st.button("🔀 Mélanger à nouveau")
    if "consig_ordre" not in st.session_state or melanger:
        etapes = ETAPES_CONSIGNATION[:]
        random.shuffle(etapes)
        st.session_state.consig_ordre = etapes
        for i in range(5):
            st.session_state.pop(f"consig_{i}", None)
        st.session_state.pop("consig_res", None)
    proposees = st.session_state.consig_ordre
    choix = []
    for i in range(5):
        choix.append(st.selectbox(f"Étape {i + 1}", proposees, index=None, key=f"consig_{i}",
                                  placeholder="Choisissez une étape…"))
    if st.button("Vérifier l'ordre", type="primary", disabled=None in choix):
        ok = choix == ETAPES_CONSIGNATION
        st.session_state.consig_res = ok
        prog.enregistrer_exercice("Ordre de consignation", "securite", ok)
    if "consig_res" in st.session_state:
        if st.session_state.consig_res:
            st.success("✅ Ordre parfait ! Vous pouvez intervenir en sécurité… après avoir délimité la zone de travail.")
        else:
            st.error("❌ Ordre incorrect. Le bon ordre est :")
            st.markdown("\n".join(f"{i + 1}. {e}" for i, e in enumerate(ETAPES_CONSIGNATION)))
            st.caption("Moyen mnémotechnique : **S**épare, **C**ondamne, **I**dentifie, **V**érifie, **M**et à la terre.")


def page() -> None:
    st.title("✍️ Mise en pratique")
    onglets = st.tabs(["🧮 Calculs guidés", "🩺 Études de cas", "📈 Diagnostic vibratoire", "🔒 Consignation"])
    with onglets[0]:
        _calculs()
    with onglets[1]:
        _etudes_de_cas()
    with onglets[2]:
        _diagnostic_vibratoire()
    with onglets[3]:
        _consignation()
