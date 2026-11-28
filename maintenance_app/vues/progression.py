"""Historique détaillé des résultats."""
from __future__ import annotations

import json

import pandas as pd
import plotly.express as px
import streamlit as st

from contenu.cours import titre_module
from core import progression as prog


def page() -> None:
    st.title("📈 Mes résultats")
    p = prog.charger()

    if not (p["quiz"] or p["exercices"] or p["examens"]):
        st.info("Aucun résultat pour l'instant. Passez un test ou faites un exercice pour voir vos statistiques ici.")
    if p["quiz"]:
        st.subheader("Tests par module")
        df = pd.DataFrame(p["quiz"])
        df["Score (%)"] = df["score"] / df["total"] * 100
        df["Module"] = df["module"].map(titre_module)
        df["Tentative"] = df.groupby("module").cumcount() + 1
        fig = px.line(df, x="Tentative", y="Score (%)", color="Module", markers=True)
        fig.add_hline(y=70, line_dash="dash", line_color="#64748b", annotation_text="Seuil de réussite 70 %")
        fig.update_layout(height=380, margin=dict(l=10, r=10, t=30, b=10), yaxis_range=[0, 105])
        st.plotly_chart(fig)
    if p["examens"]:
        st.subheader("Examens finaux")
        de = pd.DataFrame(p["examens"])
        de["Score (%)"] = de["score"] / de["total"] * 100
        de["Examen"] = range(1, len(de) + 1)
        fig = px.bar(de, x="Examen", y="Score (%)", text="Score (%)", color="Score (%)",
                     color_continuous_scale=["#dc2626", "#ca8a04", "#16a34a"], range_color=[0, 100])
        fig.update_traces(texttemplate="%{text:.0f} %")
        fig.update_layout(height=320, margin=dict(l=10, r=10, t=30, b=10), yaxis_range=[0, 105],
                          coloraxis_showscale=False)
        st.plotly_chart(fig)
    if p["exercices"]:
        st.subheader("Exercices pratiques")
        dx = pd.DataFrame(p["exercices"])
        synthese = dx.groupby("type").agg(Tentatives=("reussi", "size"), Réussites=("reussi", "sum")).reset_index()
        synthese["Taux de réussite (%)"] = synthese["Réussites"] / synthese["Tentatives"] * 100
        fig = px.bar(synthese.sort_values("Taux de réussite (%)"), x="Taux de réussite (%)", y="type",
                     orientation="h", text="Tentatives", labels={"type": ""})
        fig.update_traces(texttemplate="%{text} essai(s)", marker_color="#2563eb")
        fig.update_layout(height=80 + 32 * len(synthese), margin=dict(l=10, r=10, t=30, b=10), xaxis_range=[0, 100])
        st.plotly_chart(fig)

    st.divider()
    c1, c2, c3 = st.columns(3)
    c1.download_button("💾 Exporter ma progression (JSON)", json.dumps(p, ensure_ascii=False, indent=2),
                       file_name="progression_maintenance.json", mime="application/json")
    fichier = c2.file_uploader("Importer une progression", type="json", label_visibility="collapsed")
    if fichier is not None and c2.button("Importer"):
        try:
            donnees = json.loads(fichier.read().decode("utf-8"))
            for cle in ("cours_termines", "quiz", "exercices", "examens"):
                if not isinstance(donnees.get(cle, []), list):
                    raise ValueError(cle)
                p[cle] = donnees.get(cle, [])
            prog.sauvegarder()
            st.success("Progression importée.")
            st.rerun()
        except (ValueError, UnicodeDecodeError, json.JSONDecodeError):
            st.error("Fichier invalide.")
    if c3.button("🗑️ Réinitialiser ma progression"):
        st.session_state.confirmer_reset = True
    if st.session_state.get("confirmer_reset"):
        st.warning("Toute la progression sera effacée.")
        a, b = st.columns(2)
        if a.button("Confirmer la réinitialisation", type="primary"):
            prog.reinitialiser()
            st.session_state.confirmer_reset = False
            st.rerun()
        if b.button("Annuler"):
            st.session_state.confirmer_reset = False
            st.rerun()
