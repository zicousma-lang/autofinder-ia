"""Construit la version web mobile à partir du contenu de l'application Streamlit.

Usage :  python mobile/construire.py   (depuis le dossier maintenance_app)

Produit :
- mobile/maintenance-pro.html : page publiable (sans squelette <html>, ajouté par l'hébergeur)
- mobile/index.html           : même page avec squelette complet, à ouvrir dans un navigateur
"""
from __future__ import annotations

import json
import sys
from pathlib import Path

ICI = Path(__file__).resolve().parent
sys.path.insert(0, str(ICI.parent))

from contenu.cours import MODULES  # noqa: E402
from contenu.exercices import ETAPES_CONSIGNATION, ETUDES_DE_CAS  # noqa: E402
from contenu.quiz import QUESTIONS  # noqa: E402
from vues.formulaire import GLOSSAIRE  # noqa: E402

REPERE = "/*__CONTENU__*/"


def contenu_json() -> str:
    donnees = {"modules": MODULES, "questions": QUESTIONS, "cas": ETUDES_DE_CAS,
               "consignation": ETAPES_CONSIGNATION, "glossaire": GLOSSAIRE}
    # « < » échappé pour ne jamais fermer la balise <script> par accident
    return json.dumps(donnees, ensure_ascii=False, separators=(",", ":")).replace("<", "\\u003c")


def construire() -> tuple[Path, Path]:
    modele = (ICI / "modele.html").read_text(encoding="utf-8")
    if modele.count(REPERE) != 1:
        raise SystemExit("Repère de contenu absent ou dupliqué dans modele.html")
    page = modele.replace(REPERE, contenu_json())
    publiable = ICI / "maintenance-pro.html"
    publiable.write_text(page, encoding="utf-8")
    autonome = ICI / "index.html"
    autonome.write_text(
        '<!doctype html><html lang="fr"><head><meta charset="utf-8">'
        '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">'
        "<style>:root{padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}"
        "body{margin:0}img{max-width:100%}[hidden]{display:none!important}</style>"
        f"</head><body>{page}</body></html>", encoding="utf-8")
    return publiable, autonome


if __name__ == "__main__":
    for chemin in construire():
        print(f"{chemin.relative_to(ICI.parent)} ({chemin.stat().st_size // 1024} Ko)")
