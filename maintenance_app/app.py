"""MaintenancePro — application d'apprentissage de la maintenance industrielle.

Lancement :  streamlit run app.py   (depuis le dossier maintenance_app)
"""
from __future__ import annotations

import sys
from pathlib import Path

import streamlit as st

sys.path.insert(0, str(Path(__file__).resolve().parent))

from core import progression as prog  # noqa: E402
from vues import accueil, cours, demos, exercices, formulaire, progression, tests  # noqa: E402

st.set_page_config(page_title="MaintenancePro — Formation maintenance industrielle", page_icon="🏭",
                   layout="wide")

st.markdown("""
<style>
[data-testid="stMetricValue"] { font-size: 1.5rem; }
.block-container { padding-top: 2rem; max-width: 1200px; }
</style>
""", unsafe_allow_html=True)

PAGES = {
    "accueil": st.Page(accueil.page, title="Accueil", icon="🏠", default=True),
    "cours": st.Page(cours.page, title="Cours", icon="📚", url_path="cours"),
    "demos": st.Page(demos.page, title="Démonstrations", icon="🔬", url_path="demonstrations"),
    "exercices": st.Page(exercices.page, title="Exercices pratiques", icon="✍️", url_path="exercices"),
    "tests": st.Page(tests.page, title="Tests et examen", icon="📝", url_path="tests"),
    "resultats": st.Page(progression.page, title="Mes résultats", icon="📈", url_path="resultats"),
    "formulaire": st.Page(formulaire.page, title="Formulaire et glossaire", icon="📖", url_path="formulaire"),
}
st.session_state.pages = PAGES

prog.charger()
navigation = st.navigation({
    "Apprendre": [PAGES["accueil"], PAGES["cours"], PAGES["demos"]],
    "S'entraîner": [PAGES["exercices"], PAGES["tests"]],
    "Suivi": [PAGES["resultats"], PAGES["formulaire"]],
})

with st.sidebar:
    from core.progression import maitrise_module
    from contenu.cours import MODULES
    globale = sum(maitrise_module(m["id"]) for m in MODULES) / len(MODULES)
    st.progress(globale, text=f"Maîtrise globale : {globale:.0%}")
    st.caption("Contenu pédagogique conforme aux principales normes françaises et internationales "
               "(NF EN 13306, FD X 60-000, NF E60-182, ISO 10816-3, NF C18-510). "
               "Il ne remplace pas une formation habilitante.")

navigation.run()
