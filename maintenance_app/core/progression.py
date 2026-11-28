"""Suivi de la progression de l'apprenant, sauvegardé dans un fichier JSON local."""
from __future__ import annotations

import json
from datetime import datetime
from pathlib import Path

import streamlit as st

FICHIER = Path(__file__).resolve().parent.parent / "donnees" / "progression.json"


def _vide() -> dict:
    return {"cours_termines": [], "quiz": [], "exercices": [], "examens": []}


def charger() -> dict:
    if "progression" not in st.session_state:
        donnees = _vide()
        try:
            if FICHIER.exists():
                donnees.update(json.loads(FICHIER.read_text(encoding="utf-8")))
        except (OSError, json.JSONDecodeError):
            pass
        st.session_state.progression = donnees
    return st.session_state.progression


def sauvegarder() -> None:
    try:
        FICHIER.parent.mkdir(parents=True, exist_ok=True)
        FICHIER.write_text(json.dumps(charger(), ensure_ascii=False, indent=2), encoding="utf-8")
    except OSError:
        pass  # la progression reste disponible pendant la session


def _maintenant() -> str:
    return datetime.now().isoformat(timespec="seconds")


def marquer_cours(module_id: str, termine: bool) -> None:
    p = charger()
    if termine and module_id not in p["cours_termines"]:
        p["cours_termines"].append(module_id)
    elif not termine and module_id in p["cours_termines"]:
        p["cours_termines"].remove(module_id)
    sauvegarder()


def enregistrer_quiz(module_id: str, score: int, total: int) -> None:
    charger()["quiz"].append({"module": module_id, "score": score, "total": total, "date": _maintenant()})
    sauvegarder()


def enregistrer_exercice(type_exercice: str, module_id: str, reussi: bool) -> None:
    charger()["exercices"].append({"type": type_exercice, "module": module_id, "reussi": reussi,
                                   "date": _maintenant()})
    sauvegarder()


def enregistrer_examen(score: int, total: int) -> None:
    charger()["examens"].append({"score": score, "total": total, "date": _maintenant()})
    sauvegarder()


def meilleur_score_quiz(module_id: str) -> float | None:
    scores = [q["score"] / q["total"] for q in charger()["quiz"] if q["module"] == module_id and q["total"]]
    return max(scores) if scores else None


def maitrise_module(module_id: str) -> float:
    """Indice de maîtrise (0–1) : 30 % cours lu, 40 % meilleur quiz, 30 % réussite exercices."""
    p = charger()
    cours = 1.0 if module_id in p["cours_termines"] else 0.0
    quiz = meilleur_score_quiz(module_id) or 0.0
    ex = [e["reussi"] for e in p["exercices"] if e["module"] == module_id]
    exo = (sum(ex) / len(ex)) * min(len(ex) / 3, 1.0) if ex else 0.0
    return 0.3 * cours + 0.4 * quiz + 0.3 * exo


def reinitialiser() -> None:
    st.session_state.progression = _vide()
    sauvegarder()
