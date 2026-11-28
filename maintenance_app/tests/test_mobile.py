"""La version mobile est générée à partir du même contenu que l'application Streamlit."""
import json
import re
import sys
from pathlib import Path

RACINE = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(RACINE / "mobile"))

import construire  # noqa: E402
from contenu.quiz import QUESTIONS  # noqa: E402


def test_construction_page_mobile():
    publiable, autonome = construire.construire()
    page = publiable.read_text(encoding="utf-8")
    assert construire.REPERE not in page
    assert page.startswith("<title>")
    assert autonome.read_text(encoding="utf-8").startswith("<!doctype html>")
    brut = re.search(r"const C = (\{.*?\});\n", page, re.S).group(1)
    donnees = json.loads(brut)
    assert sum(len(v) for v in donnees["questions"].values()) == sum(len(v) for v in QUESTIONS.values())
    assert len(donnees["modules"]) == 12
    assert "</script" not in brut.lower()
