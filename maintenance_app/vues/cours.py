"""Page des cours."""
from __future__ import annotations

import streamlit as st

from contenu.cours import MODULES, MODULES_PAR_ID
from core import progression as prog
from vues.demos import DEMOS


def _etiquette(m: dict) -> str:
    fait = "✅ " if m["id"] in prog.charger()["cours_termines"] else ""
    return f"{fait}{m['icone']} {m['titre']}"


def page() -> None:
    st.title("📚 Cours")
    ids = [m["id"] for m in MODULES]
    defaut = st.session_state.get("module_actif", ids[0])
    module_id = st.selectbox("Module", ids, index=ids.index(defaut) if defaut in ids else 0,
                             format_func=lambda i: _etiquette(MODULES_PAR_ID[i]))
    st.session_state.module_actif = module_id
    m = MODULES_PAR_ID[module_id]

    st.header(f"{m['icone']} {m['titre']}")
    c1, c2, c3 = st.columns(3)
    c1.metric("Niveau", m["niveau"])
    c2.metric("Durée estimée", f"{m['duree']} min")
    meilleur = prog.meilleur_score_quiz(module_id)
    c3.metric("Meilleur score au test", f"{meilleur:.0%}" if meilleur is not None else "—")

    with st.container(border=True):
        st.markdown("**🎯 Objectifs pédagogiques**")
        for o in m["objectifs"]:
            st.markdown(f"- {o}")

    for i, s in enumerate(m["sections"], 1):
        st.subheader(f"{i}. {s['titre']}")
        if s.get("contenu"):
            st.markdown(s["contenu"])
        for formule, legende in s.get("formules", []):
            st.latex(formule)
            if legende:
                st.caption(legende)
        if s.get("encadre"):
            st.info(s["encadre"])

    if m.get("illustration") in DEMOS:
        titre, fonction, _ = DEMOS[m["illustration"]]
        st.divider()
        st.subheader(f"🔬 Illustration interactive — {titre}")
        with st.container(border=True):
            fonction(f"cours_{module_id}_")

    st.divider()
    with st.container(border=True):
        st.markdown("**📌 À retenir**")
        for r in m["a_retenir"]:
            st.markdown(f"- {r}")

    termine = module_id in prog.charger()["cours_termines"]
    nouveau = st.checkbox("J'ai terminé ce cours", value=termine, key=f"fini_{module_id}")
    if nouveau != termine:
        prog.marquer_cours(module_id, nouveau)
        st.rerun()

    c1, c2 = st.columns(2)
    if c1.button("📝 Passer le test de ce module", type="primary", width="stretch"):
        st.session_state.quiz_module = module_id
        st.session_state.quiz_sel = module_id
        st.session_state.pop("quiz", None)
        st.switch_page(st.session_state.pages["tests"])
    if c2.button("✍️ S'entraîner sur des exercices", width="stretch"):
        st.switch_page(st.session_state.pages["exercices"])
