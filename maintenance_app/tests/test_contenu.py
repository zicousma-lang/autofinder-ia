import numpy as np
import pytest

from contenu.cours import MODULES, MODULES_PAR_ID
from contenu.exercices import (ETAPES_CONSIGNATION, ETUDES_DE_CAS, GENERATEURS, est_correct, fr,
                               lire_nombre)
from contenu.quiz import QUESTIONS
from vues.demos import DEMOS


def test_chaque_module_a_un_quiz_suffisant():
    assert set(QUESTIONS) == set(MODULES_PAR_ID)
    for mid, qs in QUESTIONS.items():
        assert len(qs) >= 8, mid


def test_questions_bien_formees():
    vues = set()
    for mid, qs in QUESTIONS.items():
        for q in qs:
            assert 2 <= len(q["options"]) <= 5
            assert len(set(q["options"])) == len(q["options"]), q["q"]
            assert 0 <= q["reponse"] < len(q["options"])
            assert q["explication"]
            assert q["q"] not in vues, q["q"]
            vues.add(q["q"])


def test_modules_bien_formes():
    for m in MODULES:
        for cle in ("id", "titre", "icone", "objectifs", "sections", "a_retenir"):
            assert m[cle], (m["id"], cle)
        if m["illustration"]:
            assert m["illustration"] in DEMOS


def test_etudes_de_cas():
    for c in ETUDES_DE_CAS:
        assert c["module"] in MODULES_PAR_ID
        assert 0 <= c["reponse"] < len(c["options"])
    assert len(ETAPES_CONSIGNATION) == 5


@pytest.mark.parametrize("nom", list(GENERATEURS))
def test_generateurs(nom):
    for graine in range(40):
        ex = GENERATEURS[nom](np.random.default_rng(graine))
        assert ex["module"] in MODULES_PAR_ID
        assert ex["questions"]
        for q in ex["questions"]:
            assert np.isfinite(q["reponse"]), (nom, q)
            # la réponse attendue, arrondie comme dans la correction, est acceptée
            assert est_correct(lire_nombre(fr(q["reponse"], 2)), q["reponse"], max(q["tolerance"], 1e-9) if q["reponse"] else 0.01)
        assert ex["correction"]


def test_lecture_nombres():
    assert lire_nombre("1 234,5") == 1234.5
    assert lire_nombre("98,7 %") == 98.7
    assert lire_nombre("1.2e3") == 1200
    assert lire_nombre("abc") is None
    assert lire_nombre("") is None
    assert fr(1234.5) == "1 234,5"
    assert fr(2.0) == "2"
    assert est_correct(101, 100, 0.02) and not est_correct(103, 100, 0.02)
