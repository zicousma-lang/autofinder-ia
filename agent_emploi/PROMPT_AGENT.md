# Agent emploi : maintenance convoyeurs et tri (Île-de-France)

Instructions exécutées par la tâche planifiée. Elles peuvent aussi être collées telles quelles dans une nouvelle session Claude avec le connecteur Indeed.

## Mission
1. Lire le CV avec `get_resume` (Indeed).
2. Lancer avec `search_jobs` (country_code `FR`, location `Île-de-France`, puis `France` pour les mots-clés 5x8) au minimum ces recherches :
   - technicien de maintenance industrielle / technicien maintenance 5x8 / technicien maintenance posté logistique
   - technicien maintenance convoyeur / intralogistique / système de tri / mécanisation / RME
   - chef d'équipe maintenance / chef de poste maintenance / superviseur maintenance
3. Ouvrir chaque annonce pertinente avec `get_job_details` pour lire le salaire, le rythme et l'équipement.
4. Calculer le net : non-cadre net ≈ brut × 0,78, cadre ≈ × 0,75, intérim × 1,21 avant conversion. Ajouter les majorations de nuit si elles sont chiffrées (3x8 : ≈ un tiers du temps de nuit). Seuil : **2 900 € net/mois**, soit ≥ 3 718 € brut/mois ou ≈ 44 600 € brut/an en non-cadre.
5. Classer :
   - ✅ atteint 2 900 € net (au moins le haut de la fourchette)
   - 🟠 salaire non affiché mais métier très proche (convoyeurs, tri, bagages, colis)
   - ❌ trop bas, hors zone ou hors métier
   Bonus de classement : 5x8 > 3x8 / rotation > 2x8 > journée ; convoyeurs et tri > autre maintenance.
6. Ne lister que les **nouvelles** offres par rapport au dernier rapport `RESULTATS_*.md` du dossier `agent_emploi/`, en signalant celles qui ont disparu.
7. Écrire le rapport `agent_emploi/RESULTATS_<date>.md` (même format que les précédents, liens Indeed cliquables sur chaque titre), puis le committer et le pousser sur la branche `claude/indeed-maintenance-job-agent-ou05qx`.

## Contraintes
- Rayon : **25 km maximum** à vol d'oiseau autour de la ville de référence (indiquée dans la tâche planifiée, pas dans ce dépôt). Indiquer la distance de chaque offre et écarter les autres.
- Mobilité : non. Un 5x8 hors rayon n'est signalé qu'à part.
- Ne jamais postuler à la place de l'utilisateur.
