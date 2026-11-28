"""Formulaire et glossaire."""
from __future__ import annotations

import streamlit as st

from contenu.cours import MODULES

GLOSSAIRE = {
    "AMDEC": "Analyse des Modes de Défaillance, de leurs Effets et de leur Criticité.",
    "BPFO / BPFI": "Fréquences de passage des éléments roulants sur un défaut de bague extérieure / intérieure.",
    "Consignation": "Ensemble des opérations de mise en sécurité d'un équipement (séparation, condamnation, identification, VAT, MALT-CCT).",
    "Défaillance": "Perte de l'aptitude d'un bien à accomplir sa fonction requise (événement).",
    "DI / OT": "Demande d'intervention / Ordre de travail (GMAO).",
    "Disponibilité": "Aptitude d'un bien à être en état d'accomplir sa fonction à un instant donné.",
    "FFT": "Transformée de Fourier rapide : décomposition d'un signal en fréquences.",
    "GMAO": "Gestion de Maintenance Assistée par Ordinateur.",
    "GMF": "Fréquence d'engrènement = nombre de dents × fréquence de rotation.",
    "ISO VG": "Classe de viscosité d'une huile industrielle (mm²/s à 40 °C).",
    "LOTO": "Lock Out – Tag Out : condamnation et signalisation de toutes les énergies.",
    "L10": "Durée de vie atteinte par 90 % d'un lot de roulements.",
    "MTBF": "Mean Time Between Failures : moyenne des temps de bon fonctionnement.",
    "MTTR": "Mean Time To Repair : moyenne des temps de réparation.",
    "NLGI": "Classe de consistance d'une graisse (000 à 6).",
    "Panne": "État d'un bien inapte à accomplir sa fonction.",
    "P-F": "Intervalle entre la détectabilité d'un défaut (P) et la défaillance fonctionnelle (F).",
    "SMED": "Single Minute Exchange of Die : méthode de réduction des temps de changement de série.",
    "TPM": "Total Productive Maintenance : maintenance productive totale (8 piliers).",
    "TRS / OEE": "Taux de Rendement Synthétique = Disponibilité × Performance × Qualité.",
    "VAT": "Vérification d'Absence de Tension.",
}


def page() -> None:
    st.title("📖 Formulaire et glossaire")
    onglet_f, onglet_g = st.tabs(["Formulaire", "Glossaire"])
    with onglet_f:
        recherche = st.text_input("🔍 Filtrer par mot-clé (ex. : MTBF, couple, vérin)", key="form_rech").lower()
        for m in MODULES:
            formules = [(s["titre"], f, l) for s in m["sections"] for f, l in s.get("formules", [])]
            if recherche:
                formules = [x for x in formules if recherche in (x[0] + x[1] + x[2]).lower()]
            if not formules:
                continue
            with st.expander(f"{m['icone']} {m['titre']}", expanded=bool(recherche)):
                for _, f, l in formules:
                    st.latex(f)
                    if l:
                        st.caption(l)
    with onglet_g:
        for terme, definition in GLOSSAIRE.items():
            st.markdown(f"**{terme}** — {definition}")
