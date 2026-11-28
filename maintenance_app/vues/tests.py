"""Tests de connaissances : quiz par module et examen final."""
from __future__ import annotations

import random

import streamlit as st

from contenu.cours import MODULES, MODULES_PAR_ID, titre_module
from contenu.quiz import QUESTIONS, toutes_les_questions
from core import progression as prog

SEUIL_REUSSITE = 0.7


def _melanger(questions: list[tuple[str, dict]], graine: int) -> list[dict]:
    """Mélange l'ordre des questions et des options (en conservant la bonne réponse)."""
    rnd = random.Random(graine)
    qs = list(questions)
    rnd.shuffle(qs)
    resultat = []
    for module_id, q in qs:
        ordre = list(range(len(q["options"])))
        rnd.shuffle(ordre)
        resultat.append({"module": module_id, "q": q["q"], "options": [q["options"][i] for i in ordre],
                         "reponse": ordre.index(q["reponse"]), "explication": q["explication"]})
    return resultat


def _questionnaire(etat_cle: str, questions_source: list[tuple[str, dict]], nb: int | None,
                   on_fin) -> None:
    """Affiche un questionnaire. L'état est conservé dans st.session_state[etat_cle]."""
    etat = st.session_state.get(etat_cle)
    if etat is None:
        graine = random.randrange(10 ** 9)
        qs = _melanger(questions_source, graine)
        if nb:
            qs = qs[:nb]
        etat = {"questions": qs, "corrige": False, "graine": graine}
        st.session_state[etat_cle] = etat
    qs = etat["questions"]

    if etat["corrige"]:
        _correction(qs, etat["reponses"])
    else:
        with st.form(f"form_{etat_cle}"):
            for i, q in enumerate(qs):
                st.markdown(f"**Question {i + 1} / {len(qs)}** — {q['q']}")
                st.radio("Votre réponse", q["options"], index=None, key=f"{etat_cle}_{etat['graine']}_{i}",
                         label_visibility="collapsed")
                st.write("")
            valider = st.form_submit_button("Valider mes réponses", type="primary")
        if valider:
            # Les réponses sont mémorisées au moment de la validation (indépendamment de l'état des widgets).
            reponses = [st.session_state.get(f"{etat_cle}_{etat['graine']}_{i}") for i in range(len(qs))]
            etat["reponses"] = reponses
            etat["score"] = sum(r == q["options"][q["reponse"]] for r, q in zip(reponses, qs))
            etat["corrige"] = True
            on_fin(etat["score"], len(qs), qs)
            st.rerun()

    if etat["corrige"]:
        score, total = etat["score"], len(qs)
        ratio = score / total
        if ratio >= SEUIL_REUSSITE:
            if not etat.get("fete"):
                st.balloons()
                etat["fete"] = True
            st.success(f"🎉 **Réussi : {score} / {total} ({ratio:.0%})**")
        else:
            st.warning(f"**Score : {score} / {total} ({ratio:.0%})** — seuil de réussite : {SEUIL_REUSSITE:.0%}. "
                       "Relisez le cours et réessayez !")
        if etat_cle == "examen":
            _bilan_par_module(qs, etat)
        if st.button("🔁 Recommencer avec de nouvelles questions", key=f"re_{etat_cle}"):
            del st.session_state[etat_cle]
            st.rerun()


def _correction(qs: list[dict], reponses: list[str | None]) -> None:
    for i, (q, choix) in enumerate(zip(qs, reponses)):
        bonne = q["options"][q["reponse"]]
        st.markdown(f"**Question {i + 1} / {len(qs)}** — {q['q']}")
        lignes = []
        for opt in q["options"]:
            if opt == bonne:
                lignes.append(f"✅ **{opt}**" + (" ← votre réponse" if opt == choix else ""))
            elif opt == choix:
                lignes.append(f"❌ ~~{opt}~~ ← votre réponse")
            else:
                lignes.append(f"◻️ {opt}")
        st.markdown("  \n".join(lignes))
        if choix == bonne:
            st.success(f"Correct. {q['explication']}")
        else:
            st.error(f"{'Sans réponse' if choix is None else 'Incorrect'}. {q['explication']}")


def _bilan_par_module(qs, etat) -> None:
    import plotly.graph_objects as go
    par_module: dict[str, list[bool]] = {}
    for i, q in enumerate(qs):
        ok = etat["reponses"][i] == q["options"][q["reponse"]]
        par_module.setdefault(q["module"], []).append(ok)
    noms = [titre_module(m) for m in par_module]
    taux = [sum(v) / len(v) * 100 for v in par_module.values()]
    fig = go.Figure(go.Bar(x=taux, y=noms, orientation="h",
                           marker_color=["#16a34a" if t >= 70 else "#dc2626" for t in taux],
                           text=[f"{t:.0f} %" for t in taux], textposition="auto"))
    fig.update_xaxes(range=[0, 100], title="Taux de bonnes réponses (%)")
    fig.update_layout(height=60 + 35 * len(noms), margin=dict(l=10, r=10, t=30, b=10),
                      title="Bilan par module")
    st.plotly_chart(fig, config={"displayModeBar": False})
    faibles = [n for n, t in zip(noms, taux) if t < 70]
    if faibles:
        st.info("Modules à revoir : " + ", ".join(faibles))


def page() -> None:
    st.title("📝 Tests de connaissances")
    onglet_quiz, onglet_examen = st.tabs(["Quiz par module", "🎓 Examen final"])

    with onglet_quiz:
        ids = [m["id"] for m in MODULES]
        defaut = st.session_state.get("quiz_module", ids[0])
        module_id = st.selectbox("Module", ids, index=ids.index(defaut), format_func=titre_module, key="quiz_sel")
        if st.session_state.get("quiz_module") != module_id:
            st.session_state.quiz_module = module_id
            st.session_state.pop("quiz", None)
        meilleur = prog.meilleur_score_quiz(module_id)
        st.caption(f"{len(QUESTIONS[module_id])} questions · ordre et réponses mélangés à chaque tentative"
                   + (f" · meilleur score : {meilleur:.0%}" if meilleur is not None else ""))
        _questionnaire("quiz", [(module_id, q) for q in QUESTIONS[module_id]], None,
                       lambda s, t, _: prog.enregistrer_quiz(module_id, s, t))

    with onglet_examen:
        st.markdown(f"**20 questions** tirées au hasard parmi les {len(toutes_les_questions())} de la banque, "
                    f"tous modules confondus. Seuil de réussite : **{SEUIL_REUSSITE:.0%}**.")
        if "examen" not in st.session_state and not st.button("▶️ Démarrer l'examen", type="primary"):
            return
        _questionnaire("examen", toutes_les_questions(), 20, lambda s, t, _: prog.enregistrer_examen(s, t))
