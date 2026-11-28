"""Accueil et tableau de bord de progression."""
from __future__ import annotations

import pandas as pd
import plotly.graph_objects as go
import streamlit as st

from contenu.cours import MODULES
from contenu.quiz import toutes_les_questions
from contenu.exercices import ETUDES_DE_CAS, GENERATEURS
from core import progression as prog
from vues.demos import DEMOS


def page() -> None:
    st.title("🏭 MaintenancePro — Apprendre la maintenance industrielle")
    st.markdown("Une formation interactive pour techniciens, étudiants (BTS MS, BUT GIM, Bac Pro MSPC) et "
                "professionnels : **cours**, **démonstrations animées**, **exercices** et **tests** corrigés.")

    p = prog.charger()
    c = st.columns(4)
    c[0].metric("Modules de cours", len(MODULES))
    c[1].metric("Démonstrations interactives", len(DEMOS))
    c[2].metric("Questions de test", len(toutes_les_questions()))
    c[3].metric("Exercices", f"{len(GENERATEURS)} générateurs + {len(ETUDES_DE_CAS) + 2} cas")

    st.subheader("🧭 Parcours conseillé")
    etapes = st.columns(4)
    for col, (icone, titre, texte, cle) in zip(etapes, [
        ("📚", "1. Cours", "Lisez le module et manipulez son illustration.", "cours"),
        ("🔬", "2. Démonstrations", "Explorez les simulateurs pour comprendre.", "demos"),
        ("✍️", "3. Exercices", "Calculs à valeurs aléatoires, études de cas, diagnostic.", "exercices"),
        ("📝", "4. Tests", "Validez vos acquis : quiz puis examen final.", "tests"),
    ]):
        with col.container(border=True):
            st.markdown(f"### {icone}\n**{titre}**\n\n{texte}")
            if st.button("Ouvrir", key=f"acc_{cle}", width="stretch"):
                st.switch_page(st.session_state.pages[cle])

    st.subheader("📈 Ma progression")
    maitrise = [prog.maitrise_module(m["id"]) for m in MODULES]
    globale = sum(maitrise) / len(maitrise)
    st.progress(globale, text=f"Maîtrise globale : {globale:.0%}")
    col1, col2 = st.columns([3, 2])
    with col1:
        noms = [m["titre"] if len(m["titre"]) < 28 else m["titre"][:26] + "…" for m in MODULES]
        fig = go.Figure(go.Scatterpolar(r=[v * 100 for v in maitrise] + [maitrise[0] * 100], theta=noms + [noms[0]],
                                        fill="toself", line=dict(color="#2563eb"), name="Maîtrise"))
        fig.update_layout(polar=dict(radialaxis=dict(range=[0, 100], ticksuffix=" %")), height=430,
                          margin=dict(l=60, r=60, t=30, b=30), showlegend=False)
        st.plotly_chart(fig, config={"displayModeBar": False})
    with col2:
        tableau = pd.DataFrame({
            "Module": [f"{m['icone']} {m['titre']}" for m in MODULES],
            "Cours": ["✅" if m["id"] in p["cours_termines"] else "—" for m in MODULES],
            "Meilleur test": [f"{s:.0%}" if (s := prog.meilleur_score_quiz(m["id"])) is not None else "—" for m in MODULES],
            "Maîtrise": [v * 100 for v in maitrise],
        })
        st.dataframe(tableau, hide_index=True, height=440, column_config={
            "Maîtrise": st.column_config.ProgressColumn("Maîtrise", min_value=0, max_value=100, format="%.0f %%")})
    st.caption("Maîtrise = 30 % cours terminé + 40 % meilleur score au test + 30 % réussite aux exercices.")

    if p["examens"]:
        dernier = p["examens"][-1]
        st.info(f"🎓 Dernier examen final : **{dernier['score']} / {dernier['total']}** ({dernier['date'][:10]})")
