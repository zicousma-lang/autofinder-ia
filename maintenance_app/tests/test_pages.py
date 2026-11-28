"""Rendu des pages et des démonstrations avec le banc de test Streamlit (AppTest)."""
from pathlib import Path

import pytest
from streamlit.testing.v1 import AppTest

RACINE = str(Path(__file__).resolve().parent.parent)


def _script_page(racine: str, module: str, fichier: str) -> None:
    import importlib
    import sys

    import streamlit as st

    sys.path.insert(0, racine)
    from core import progression
    from pathlib import Path as P
    progression.FICHIER = P(fichier)
    st.session_state.pages = {}
    importlib.import_module(f"vues.{module}").page()


def _script_demo(racine: str, cle: str) -> None:
    import sys
    sys.path.insert(0, racine)
    from vues.demos import DEMOS
    DEMOS[cle][1](f"t_{cle}_")


@pytest.mark.parametrize("module", ["accueil", "cours", "demos", "exercices", "tests", "progression", "formulaire"])
def test_page_sans_erreur(module, tmp_path):
    at = AppTest.from_function(_script_page, args=(RACINE, module, str(tmp_path / "p.json")), default_timeout=60)
    at.run()
    assert not at.exception, at.exception


def _cles_demos():
    import sys
    sys.path.insert(0, RACINE)
    from vues.demos import DEMOS
    return list(DEMOS)


@pytest.mark.parametrize("cle", _cles_demos())
def test_demo_sans_erreur(cle):
    at = AppTest.from_function(_script_demo, args=(RACINE, cle), default_timeout=60)
    at.run()
    assert not at.exception, at.exception


def test_parcours_quiz(tmp_path):
    """Répondre juste au quiz puis valider : score enregistré et correction affichée avec les réponses."""
    at = AppTest.from_function(_script_page, args=(RACINE, "tests", str(tmp_path / "p.json")), default_timeout=60)
    at.run()
    questions = at.session_state["quiz"]["questions"]
    assert len(at.radio) == len(questions) >= 8
    for r, q in zip(at.radio, questions):
        r.set_value(q["options"][q["reponse"]])
    at.button[0].click()  # bouton de validation du formulaire
    at.run()
    assert not at.exception
    enregistre = at.session_state["progression"]["quiz"][-1]
    assert enregistre["score"] == enregistre["total"] == len(questions)
    assert not at.error, "aucune réponse ne doit apparaître comme fausse ou manquante"
    assert len(at.success) >= len(questions)


def test_application_complete():
    at = AppTest.from_file(str(Path(RACINE) / "app.py"), default_timeout=60)
    at.run()
    assert not at.exception, at.exception
