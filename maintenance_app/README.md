# 🏭 MaintenancePro — apprendre la maintenance industrielle

Application interactive (en français) pour se former à la maintenance industrielle :
**cours**, **démonstrations animées**, **exercices pratiques** et **tests** corrigés, avec suivi de progression.

## Lancer l'application

```bash
cd maintenance_app
pip install -r requirements.txt
streamlit run app.py
```

L'application s'ouvre dans le navigateur (http://localhost:8501).

## Version mobile (téléphone)

Le dossier `mobile/` contient une version web autonome (HTML/JavaScript) de l'application, utilisable sur
téléphone sans installer Python : cours, simulateurs, exercices et tests. Elle est générée à partir du même
contenu que l'application Streamlit :

```bash
python mobile/construire.py   # régénère mobile/index.html et mobile/maintenance-pro.html
```

`mobile/index.html` s'ouvre directement dans un navigateur (connexion Internet nécessaire pour charger
les bibliothèques de graphiques et de formules). La progression y est gardée dans le navigateur.

## Contenu

| Rubrique | Contenu |
|---|---|
| 📚 **Cours** (12 modules) | Fondamentaux (NF EN 13306, niveaux FD X 60-000) · Fiabilité / FMD / Weibull · TRS-OEE · AMDEC · Analyse des pannes (Pareto, Ishikawa, 5 pourquoi, arbre des défaillances) · Analyse vibratoire (FFT, ISO 10816-3, roulements) · Roulements et lubrification · Moteur asynchrone · Hydraulique et pneumatique · Sécurité (consignation, habilitations, LOTO) · Maintenance conditionnelle et CND · Organisation (GMAO, TPM, 5S, coûts) |
| 🔬 **Démonstrations** (12 simulateurs) | Courbe en baignoire · Loi de Weibull · Simulation Monte-Carlo de disponibilité · Optimisation du préventif (coût global) · Calculateur TRS (cascade + jauges) · Pareto éditable · AMDEC et matrice de criticité · Simulateur vibratoire (signal, spectre FFT, enveloppe, zones ISO) · Courbe P-F · Durée de vie L10 · Moteur asynchrone (courbe couple-vitesse) · Vérin hydraulique |
| ✍️ **Exercices** | 9 générateurs de calculs à valeurs aléatoires avec correction détaillée · 8 études de cas de diagnostic · Diagnostic vibratoire « machine mystère » · Remise en ordre des étapes de consignation |
| 📝 **Tests** | 103 QCM avec explications (quiz par module, ordre mélangé) · Examen final de 20 questions avec bilan par module |
| 📈 **Suivi** | Indice de maîtrise par module (radar), historique des scores, export / import JSON |
| 📖 **Formulaire** | Toutes les formules du cours, recherche par mot-clé, glossaire |

La progression est enregistrée localement dans `maintenance_app/donnees/progression.json` (non versionné).

## Structure

```
maintenance_app/
├── app.py              # point d'entrée et navigation
├── core/
│   ├── calculs.py      # formules de maintenance (fonctions pures)
│   ├── graphiques.py   # figures Plotly
│   └── progression.py  # sauvegarde de la progression
├── contenu/
│   ├── cours.py        # textes des 12 modules
│   ├── quiz.py         # banque de QCM
│   └── exercices.py    # générateurs d'exercices et études de cas
├── vues/               # une page par rubrique
└── tests/              # tests automatisés (pytest)
```

## Tests automatisés

```bash
cd maintenance_app
python -m pytest
```

Ils vérifient les formules (exemples du cours, propriétés de Weibull, FFT, enveloppe…),
la cohérence de la banque de questions, les générateurs d'exercices et le rendu de chaque page.

> Contenu pédagogique : il ne remplace pas une formation habilitante (habilitation électrique notamment).
