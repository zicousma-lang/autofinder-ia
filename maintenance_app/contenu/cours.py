"""Contenu des cours de maintenance industrielle.

Chaque module comporte : objectifs, sections (texte Markdown + formules LaTeX facultatives),
une illustration interactive (clé `illustration`) et un résumé « À retenir ».
"""
from __future__ import annotations

MODULES: list[dict] = [
    # ------------------------------------------------------------------ 1
    {
        "id": "fondamentaux",
        "titre": "Fondamentaux de la maintenance",
        "icone": "🏭",
        "niveau": "Débutant",
        "duree": 25,
        "objectifs": [
            "Définir la maintenance selon la norme NF EN 13306",
            "Distinguer maintenance corrective, préventive et améliorative",
            "Connaître les 5 niveaux de maintenance (FD X 60-000)",
            "Lire la courbe en baignoire",
        ],
        "sections": [
            {
                "titre": "Qu'est-ce que la maintenance ?",
                "contenu": """
La norme **NF EN 13306** définit la maintenance comme *« l'ensemble de toutes les actions
techniques, administratives et de management durant le cycle de vie d'un bien, destinées
à le maintenir ou à le rétablir dans un état dans lequel il peut accomplir la fonction requise »*.

Trois idées clés :
- **Maintenir** : agir *avant* la défaillance (préventif).
- **Rétablir** : agir *après* la défaillance (correctif).
- **Fonction requise** : on maintient une *fonction*, pas seulement une machine.

Vocabulaire indispensable :

| Terme | Définition |
|---|---|
| **Défaillance** | Perte de l'aptitude d'un bien à accomplir sa fonction requise (c'est un *événement*). |
| **Panne** | État d'un bien inapte à accomplir sa fonction (c'est un *état*, qui suit la défaillance). |
| **Dégradation** | Évolution irréversible d'une caractéristique (usure, corrosion, fatigue…). |
| **Mode de défaillance** | Manière dont la défaillance se manifeste (fuite, rupture, grippage…). |
""",
            },
            {
                "titre": "Les types de maintenance",
                "contenu": """
**1. Maintenance corrective** — exécutée *après* la détection d'une panne.
- *Palliative* : dépannage provisoire pour remettre en service rapidement (doit être suivi d'une réparation).
- *Curative* : réparation durable qui rétablit le bien dans son état initial.

**2. Maintenance préventive** — exécutée *avant* la défaillance pour en réduire la probabilité.
- *Systématique* : selon un échéancier fixe (temps, nombre de cycles, kilomètres). Exemple : vidange toutes les 2 000 h.
- *Conditionnelle* : déclenchée par l'état mesuré du bien (vibrations, température, analyse d'huile…) lorsqu'un **seuil d'alerte** est franchi.
- *Prévisionnelle* : conditionnelle + **extrapolation** de la tendance pour prévoir la date de la défaillance et planifier au meilleur moment.

**3. Maintenance améliorative** — modifier le bien pour supprimer une cause de défaillance ou améliorer
sa maintenabilité, sa sécurité ou ses performances.
""",
                "encadre": "💡 Le bon choix dépend du coût de la défaillance, de sa prévisibilité "
                           "et de la criticité de l'équipement. Une ampoule de bureau peut rester en "
                           "correctif ; une turbine de centrale ne le peut pas.",
            },
            {
                "titre": "Les 5 niveaux de maintenance (FD X 60-000)",
                "contenu": """
| Niveau | Nature des actions | Intervenant type |
|---|---|---|
| **1** | Réglages simples prévus par le constructeur, sans démontage (graissage, contrôle visuel, purge). | Opérateur / exploitant |
| **2** | Actions simples selon procédures, échange de consommables standard (filtres, fusibles). | Technicien habilité |
| **3** | Diagnostic, réparation par échange de composants, réglages et réétalonnages. | Technicien spécialisé |
| **4** | Travaux importants de maintenance corrective ou préventive (hors rénovation). | Équipe avec encadrement technique spécialisé |
| **5** | Rénovation, reconstruction, réparations importantes. | Constructeur ou atelier central spécialisé |
""",
            },
            {
                "titre": "La courbe en baignoire",
                "contenu": """
Le taux de défaillance **λ(t)** d'un équipement évolue au cours de sa vie en trois phases :

1. **Jeunesse** : λ décroît. Défaillances précoces dues à des défauts de fabrication ou de montage.
   → *Rodage, déverminage, contrôle à la réception.*
2. **Vie utile (maturité)** : λ est sensiblement constant. Défaillances aléatoires.
   → *Maintenance conditionnelle, corrective.*
3. **Vieillissement (usure)** : λ croît. Usure, fatigue, corrosion.
   → *Maintenance préventive systématique ou remplacement.*

L'illustration ci-dessous montre ces trois phases. Le paramètre **β** de la loi de Weibull
(module « Fiabilité ») permet d'identifier la phase.
""",
            },
        ],
        "illustration": "baignoire",
        "a_retenir": [
            "Défaillance = événement ; panne = état.",
            "Corrective (palliative/curative), préventive (systématique/conditionnelle/prévisionnelle), améliorative.",
            "5 niveaux : de l'opérateur (1) au constructeur (5).",
            "Courbe en baignoire : jeunesse (λ↓), vie utile (λ constant), usure (λ↑).",
        ],
    },
    # ------------------------------------------------------------------ 2
    {
        "id": "fmd",
        "titre": "Fiabilité, maintenabilité, disponibilité (FMD)",
        "icone": "📊",
        "niveau": "Intermédiaire",
        "duree": 35,
        "objectifs": [
            "Calculer MTBF, MTTR et disponibilité à partir d'un historique",
            "Utiliser la loi exponentielle et la loi de Weibull",
            "Interpréter le paramètre de forme β",
        ],
        "sections": [
            {
                "titre": "Les indicateurs de base",
                "contenu": """
- **Fiabilité** : aptitude d'un bien à accomplir sa fonction, dans des conditions données, pendant une durée donnée.
- **Maintenabilité** : aptitude d'un bien à être maintenu ou rétabli dans un état de fonctionnement.
- **Disponibilité** : aptitude d'un bien à être en état d'accomplir sa fonction à un instant donné.

La disponibilité dépend à la fois de la fiabilité (pannes rares) et de la maintenabilité (réparations rapides).
""",
                "formules": [
                    (r"MTBF = \frac{\sum \text{temps de bon fonctionnement}}{\text{nombre de défaillances}}",
                     "Mean Time Between Failures — moyenne des temps de bon fonctionnement"),
                    (r"MTTR = \frac{\sum \text{temps d'intervention}}{\text{nombre d'interventions}}",
                     "Mean Time To Repair — moyenne des temps techniques de réparation"),
                    (r"D_i = \frac{MTBF}{MTBF + MTTR}", "Disponibilité intrinsèque"),
                    (r"\lambda = \frac{1}{MTBF}", "Taux de défaillance (période de vie utile)"),
                ],
            },
            {
                "titre": "Exemple résolu",
                "contenu": """
Une pompe a fonctionné **1 200 h** sur un mois. Elle a subi **4 pannes** ayant nécessité
respectivement 3 h, 5 h, 2 h et 6 h de réparation.

1. Temps de réparation total = 3 + 5 + 2 + 6 = **16 h** → MTTR = 16 / 4 = **4 h**
2. Temps de bon fonctionnement = 1 200 − 16 = **1 184 h** → MTBF = 1 184 / 4 = **296 h**
3. Disponibilité : Dᵢ = 296 / (296 + 4) = **98,7 %**
4. Taux de défaillance : λ = 1 / 296 ≈ **3,38 × 10⁻³ défaillance/h**
""",
            },
            {
                "titre": "Loi exponentielle (λ constant)",
                "contenu": """
En période de vie utile, la probabilité de survie (fiabilité) suit une loi exponentielle.
Propriété remarquable : **R(MTBF) = e⁻¹ ≈ 36,8 %**. Seul un équipement sur trois atteint son MTBF sans panne !
La loi exponentielle est *sans mémoire* : un équipement « vieux » n'est pas plus fragile qu'un neuf.
Le remplacement préventif systématique est donc **inutile** dans cette phase.
""",
                "formules": [(r"R(t) = e^{-\lambda t} \qquad F(t) = 1 - R(t)", "Fiabilité et probabilité de défaillance")],
            },
            {
                "titre": "Loi de Weibull",
                "contenu": """
La loi de Weibull modélise les trois phases de la courbe en baignoire grâce à trois paramètres :

- **β (forme)** : β < 1 → jeunesse ; β = 1 → vie utile (loi exponentielle) ; β > 1 → usure.
  Pour β ≈ 3,5 la loi ressemble à une loi normale.
- **η (échelle)** : durée de vie caractéristique ; à t = η + γ, **63,2 %** des équipements ont défailli.
- **γ (position)** : durée pendant laquelle aucune défaillance n'est possible (souvent 0).

Manipulez les curseurs dans l'illustration pour voir l'effet de β et η.
""",
                "formules": [
                    (r"R(t) = \exp\left[-\left(\frac{t-\gamma}{\eta}\right)^{\beta}\right]", "Fiabilité"),
                    (r"\lambda(t) = \frac{\beta}{\eta}\left(\frac{t-\gamma}{\eta}\right)^{\beta-1}", "Taux de défaillance"),
                    (r"MTBF = \gamma + \eta \, \Gamma\left(1 + \frac{1}{\beta}\right)", "Γ : fonction gamma d'Euler"),
                ],
            },
        ],
        "illustration": "weibull",
        "a_retenir": [
            "MTBF = temps de bon fonctionnement / nombre de pannes.",
            "MTTR = temps de réparation / nombre d'interventions.",
            "Dᵢ = MTBF / (MTBF + MTTR).",
            "R(MTBF) ≈ 37 % en loi exponentielle.",
            "Weibull : β < 1 jeunesse, β = 1 aléatoire, β > 1 usure.",
        ],
    },
    # ------------------------------------------------------------------ 3
    {
        "id": "trs",
        "titre": "Performance : TRS / OEE",
        "icone": "⚙️",
        "niveau": "Intermédiaire",
        "duree": 25,
        "objectifs": [
            "Décomposer les temps de production (NF E60-182)",
            "Calculer le TRS et ses trois taux",
            "Identifier les 6 grandes pertes",
        ],
        "sections": [
            {
                "titre": "Décomposition des temps",
                "contenu": """
- **Temps requis (Tr)** : temps pendant lequel on a prévu de produire.
- **Temps de fonctionnement (Tf)** : Tr − arrêts (pannes, changements de série, réglages, attentes).
- **Temps net (Tn)** : temps nécessaire pour produire *toutes* les pièces à la cadence nominale = nombre de pièces × temps de cycle théorique.
- **Temps utile (Tu)** : temps nécessaire pour produire les *pièces bonnes* à la cadence nominale.
""",
            },
            {
                "titre": "Calcul du TRS",
                "contenu": """
Le **TRS** (Taux de Rendement Synthétique), appelé **OEE** (*Overall Equipment Effectiveness*)
en anglais, mesure la part du temps requis réellement transformée en production conforme.

**Repères** : < 60 % faible ; 60–85 % à améliorer ; ≥ 85 % niveau « classe mondiale ».
""",
                "formules": [
                    (r"TRS = \frac{T_u}{T_r} = D_o \times T_p \times T_q", ""),
                    (r"D_o = \frac{T_f}{T_r} \quad T_p = \frac{T_n}{T_f} \quad T_q = \frac{T_u}{T_n} = \frac{\text{pièces bonnes}}{\text{pièces produites}}",
                     "Disponibilité opérationnelle, taux de performance, taux de qualité"),
                ],
            },
            {
                "titre": "Les 6 grandes pertes (TPM)",
                "contenu": """
| Taux affecté | Perte |
|---|---|
| Disponibilité | 1. Pannes · 2. Changements de série et réglages |
| Performance | 3. Micro-arrêts et marche à vide · 4. Ralentissements (cadence réduite) |
| Qualité | 5. Rebuts et retouches · 6. Pertes au démarrage |
""",
                "encadre": "💡 Exemple : Tr = 480 min, 60 min d'arrêts, temps de cycle 30 s, "
                           "700 pièces dont 680 bonnes. Do = 420/480 = 87,5 % ; Tp = 350/420 = 83,3 % ; "
                           "Tq = 680/700 = 97,1 % → TRS = 70,8 %.",
            },
        ],
        "illustration": "trs",
        "a_retenir": [
            "TRS = Tu / Tr = Disponibilité × Performance × Qualité.",
            "Tn = pièces produites × temps de cycle théorique ; Tu = pièces bonnes × temps de cycle.",
            "Classe mondiale : TRS ≥ 85 %.",
        ],
    },
    # ------------------------------------------------------------------ 4
    {
        "id": "amdec",
        "titre": "AMDEC et criticité",
        "icone": "🧩",
        "niveau": "Intermédiaire",
        "duree": 30,
        "objectifs": [
            "Conduire une AMDEC machine",
            "Calculer et hiérarchiser la criticité C = F × G × D",
            "Définir des actions correctives",
        ],
        "sections": [
            {
                "titre": "Principe de l'AMDEC",
                "contenu": """
L'**AMDEC** (Analyse des Modes de Défaillance, de leurs Effets et de leur Criticité — *FMECA* en anglais)
est une méthode **inductive** : on part des composants et on recherche, pour chacun :

1. Sa **fonction**
2. Ses **modes de défaillance** (comment il peut défaillir)
3. Les **causes** possibles
4. Les **effets** sur le système, la production, la sécurité
5. Les moyens de **détection**
6. La **criticité** et les **actions** à mener

Elle se mène en **groupe pluridisciplinaire** (maintenance, production, méthodes, qualité, sécurité).
""",
            },
            {
                "titre": "Grille de cotation (exemple sur 4 niveaux)",
                "contenu": """
| Note | Fréquence (F) | Gravité (G) | Non-détection (D) |
|---|---|---|---|
| 1 | < 1 fois par an | Arrêt < 15 min, sans conséquence | Détection certaine (visuelle, alarme) |
| 2 | < 1 fois par trimestre | Arrêt 15 min à 1 h | Détection par l'opérateur lors d'une ronde |
| 3 | < 1 fois par semaine | Arrêt 1 h à 1 jour, ou défaut qualité | Détection difficile, nécessite un contrôle |
| 4 | > 1 fois par semaine | Arrêt > 1 jour, ou risque pour la sécurité | Indécelable avant la défaillance |

Les grilles sont **propres à chaque entreprise** (souvent de 1 à 4, 1 à 5 ou 1 à 10).
""",
                "formules": [(r"C = F \times G \times D", "Criticité (avec 4 niveaux : de 1 à 64)")],
            },
            {
                "titre": "Exploitation des résultats",
                "contenu": """
On fixe un **seuil de criticité** (par exemple C ≥ 12). Les modes au-dessus du seuil font l'objet d'actions :

- **Réduire F** : maintenance préventive, amélioration de conception, meilleure lubrification.
- **Réduire G** : redondance, stock de pièces de rechange, procédure de dépannage rapide.
- **Réduire D** : capteurs, alarmes, inspections, maintenance conditionnelle.

Après actions, on **recote** pour vérifier que la criticité est passée sous le seuil.
""",
                "encadre": "⚠️ Une gravité maximale liée à la sécurité des personnes impose une action, "
                           "même si la criticité totale est faible.",
            },
        ],
        "illustration": "matrice",
        "a_retenir": [
            "AMDEC = méthode inductive, en groupe, composant par composant.",
            "C = F × G × D ; au-dessus du seuil → action.",
            "Agir sur F (prévention), G (conséquences) ou D (détection), puis recoter.",
        ],
    },
    # ------------------------------------------------------------------ 5
    {
        "id": "analyse_pannes",
        "titre": "Analyse des pannes et résolution de problèmes",
        "icone": "🔎",
        "niveau": "Débutant",
        "duree": 25,
        "objectifs": [
            "Hiérarchiser les problèmes avec Pareto (méthode ABC)",
            "Rechercher les causes avec Ishikawa et les 5 pourquoi",
            "Comprendre l'arbre des défaillances",
        ],
        "sections": [
            {
                "titre": "Diagramme de Pareto (méthode ABC)",
                "contenu": """
Principe : **environ 20 % des causes génèrent 80 % des effets**. On classe les causes par ordre
décroissant (de temps d'arrêt, de coût ou de nombre de pannes) et on trace le cumul en pourcentage.

- **Classe A** : causes représentant ~80 % du cumul → **priorité absolue**
- **Classe B** : de 80 % à 95 % → actions secondaires
- **Classe C** : les 5 % restants → à traiter en dernier

⚠️ Le critère de classement compte : un Pareto en **nombre de pannes** et un Pareto en **temps d'arrêt**
ne donnent pas forcément les mêmes priorités. On peut aussi croiser les deux (indice de criticité).
""",
            },
            {
                "titre": "Diagramme d'Ishikawa (5M)",
                "contenu": """
Aussi appelé diagramme **causes-effet** ou **arête de poisson**. On classe les causes possibles
d'un problème en 5 familles :

| Famille | Exemples |
|---|---|
| **Matière** | Matière première non conforme, lubrifiant inadapté |
| **Matériel** (Machine) | Usure, réglage dérivé, capteur défectueux |
| **Méthode** | Procédure absente ou inadaptée, mauvais couple de serrage |
| **Main-d'œuvre** | Formation insuffisante, erreur humaine |
| **Milieu** | Température, poussière, humidité, vibrations environnantes |

Variante **7M** : + **Mesure** et **Management**.
""",
            },
            {
                "titre": "Les 5 pourquoi et l'arbre des défaillances",
                "contenu": """
**Les 5 pourquoi** : on pose la question « pourquoi ? » successivement jusqu'à la **cause racine**.

> La machine s'est arrêtée. *Pourquoi ?* → Le moteur a disjoncté.
> *Pourquoi ?* → Surintensité. *Pourquoi ?* → Le roulement était grippé.
> *Pourquoi ?* → Il n'était plus lubrifié. *Pourquoi ?* → La crépine de la pompe de graissage était bouchée
> et aucun contrôle n'était prévu. → **Action : ajouter la crépine au plan de maintenance préventive.**

**L'arbre des défaillances (AdD)** est une méthode **déductive** : on part de l'événement
redouté (au sommet) et on descend vers les causes élémentaires reliées par des portes logiques
**ET** (toutes les causes sont nécessaires) et **OU** (une seule suffit).
""",
                "formules": [
                    (r"P_{OU} = 1 - \prod (1 - p_i) \qquad P_{ET} = \prod p_i",
                     "Probabilité en sortie d'une porte (événements indépendants)"),
                ],
            },
        ],
        "illustration": "pareto",
        "a_retenir": [
            "Pareto : 20 % des causes → 80 % des effets ; classes A, B, C.",
            "Ishikawa 5M : Matière, Matériel, Méthode, Main-d'œuvre, Milieu.",
            "5 pourquoi : remonter à la cause racine, pas au symptôme.",
            "AMDEC = inductive ; arbre des défaillances = déductive.",
        ],
    },
    # ------------------------------------------------------------------ 6
    {
        "id": "vibrations",
        "titre": "Analyse vibratoire",
        "icone": "📈",
        "niveau": "Avancé",
        "duree": 40,
        "objectifs": [
            "Choisir la grandeur de mesure adaptée (déplacement, vitesse, accélération)",
            "Lire un spectre FFT et reconnaître les signatures de défauts",
            "Évaluer la sévérité vibratoire selon l'ISO 10816-3",
        ],
        "sections": [
            {
                "titre": "Grandeurs et capteurs",
                "contenu": """
Une vibration est un mouvement oscillant autour d'une position d'équilibre. On la caractérise par :

| Grandeur | Unité | Usage privilégié |
|---|---|---|
| **Déplacement** | µm | Basses fréquences (< 10 Hz), paliers lisses (capteurs de proximité) |
| **Vitesse** | mm/s | 10 Hz – 1 kHz : **sévérité globale** (normes ISO), défauts de rotation |
| **Accélération** | m/s² ou g | Hautes fréquences (> 1 kHz) : roulements, engrenages |

Le capteur le plus courant est l'**accéléromètre piézoélectrique**, fixé de préférence par goujon ou
embase magnétique, au plus près des paliers, dans les **3 directions** (radiale horizontale, radiale
verticale, axiale).
""",
                "formules": [
                    (r"V_{eff} = \frac{V_{crête}}{\sqrt{2}} \quad \text{(signal sinusoïdal)}", "Valeur efficace (RMS)"),
                    (r"f_r = \frac{N}{60}", "Fréquence de rotation (Hz) pour N en tr/min"),
                ],
            },
            {
                "titre": "Le spectre FFT",
                "contenu": """
Le signal temporel est souvent illisible. La **transformée de Fourier rapide (FFT)** le décompose en
une somme de sinusoïdes : le **spectre** montre l'amplitude de chaque fréquence.
On exprime les fréquences en **multiples de la vitesse de rotation** (1×, 2×, 3×…), appelés *harmoniques*.
""",
            },
            {
                "titre": "Signatures des principaux défauts",
                "contenu": """
| Défaut | Signature spectrale caractéristique |
|---|---|
| **Balourd** | Pic dominant à **1×**, radial, stable en phase. Amplitude ∝ vitesse². |
| **Désalignement** | Pics à **1× et 2×** (souvent 2× élevé), **forte composante axiale**. |
| **Jeu / desserrage** | **Nombreuses harmoniques** de 1× (jusqu'à 10×), parfois des sous-harmoniques (½×). |
| **Défaut de roulement** | Fréquences non synchrones **BPFO, BPFI, BSF, FTF** ; chocs → excitation de résonances en haute fréquence ; visibles dans le **spectre d'enveloppe**. |
| **Engrènement** | Pic à la fréquence d'engrènement **GMF = Z × fr**, entouré de **bandes latérales** à ± fr. |
| **Électrique** | Pic à **2 × fréquence réseau** (100 Hz en 50 Hz), disparaît instantanément à la coupure. |

Le **simulateur vibratoire** (onglet Démonstrations) permet de combiner ces défauts et d'observer leur spectre.
""",
                "formules": [
                    (r"BPFO = \frac{n}{2} f_r \left(1 - \frac{d}{D}\cos\alpha\right) \qquad BPFI = \frac{n}{2} f_r \left(1 + \frac{d}{D}\cos\alpha\right)",
                     "n : nombre d'éléments roulants, d : diamètre bille, D : diamètre primitif, α : angle de contact"),
                ],
            },
            {
                "titre": "Sévérité vibratoire — ISO 10816-3",
                "contenu": """
La norme évalue la **vitesse efficace globale (mm/s RMS, 10 Hz – 1 kHz)** mesurée sur les paliers.

| Classe de machine | Support | A/B | B/C | C/D |
|---|---|---|---|---|
| Groupe 2 (15 – 300 kW) | Rigide | 1,4 | 2,8 | 4,5 |
| Groupe 2 (15 – 300 kW) | Souple | 2,3 | 4,5 | 7,1 |
| Groupe 1 (300 kW – 50 MW) | Rigide | 2,3 | 4,5 | 7,1 |
| Groupe 1 (300 kW – 50 MW) | Souple | 3,5 | 7,1 | 11 |

**A** neuf · **B** acceptable · **C** fonctionnement limité · **D** dangereux.
L'**évolution** (tendance) est souvent plus parlante que la valeur absolue : un doublement du niveau est une alerte.
""",
            },
        ],
        "illustration": "vibrations",
        "a_retenir": [
            "Vitesse (mm/s RMS) pour la sévérité globale ; accélération pour roulements/engrenages.",
            "Balourd 1× radial ; désalignement 2× + axial ; desserrage = harmoniques.",
            "Roulement : BPFO/BPFI, analyse d'enveloppe ; engrenage : GMF + bandes latérales.",
            "ISO 10816-3 : zones A, B, C, D.",
        ],
    },
    # ------------------------------------------------------------------ 7
    {
        "id": "roulements",
        "titre": "Roulements et lubrification",
        "icone": "🛞",
        "niveau": "Intermédiaire",
        "duree": 30,
        "objectifs": [
            "Connaître les principaux types de roulements",
            "Calculer la durée de vie nominale L10",
            "Choisir et appliquer un lubrifiant",
        ],
        "sections": [
            {
                "titre": "Types de roulements",
                "contenu": """
| Type | Charges supportées | Applications |
|---|---|---|
| Rigide à billes | Radiale + axiale modérée | Moteurs électriques, ventilateurs |
| À contact oblique | Radiale + axiale importante (un sens) | Broches, pompes (montés par paires) |
| À rouleaux cylindriques | Radiale forte, pas d'axiale | Réducteurs, laminoirs |
| À rouleaux coniques | Radiale + axiale combinées | Moyeux de roue, réducteurs |
| À rotule sur rouleaux | Radiale très forte, tolère le désalignement | Concasseurs, convoyeurs |
| Butée à billes | Axiale uniquement | Vérins à vis, tables tournantes |

**Causes de défaillance prématurée** : lubrification inadaptée (≈ 36 %), contamination (≈ 14 %),
montage incorrect (≈ 16 %), fatigue (≈ 34 %, seule cause « normale »).
""",
            },
            {
                "titre": "Durée de vie nominale",
                "contenu": """
La **durée de vie L10** est le nombre de tours (en millions) atteint ou dépassé par **90 %** d'un
lot de roulements identiques. **C** est la charge dynamique de base (catalogue), **P** la charge
dynamique équivalente appliquée.

Doubler la charge sur un roulement à billes divise sa durée de vie par **2³ = 8** !
""",
                "formules": [
                    (r"L_{10} = \left(\frac{C}{P}\right)^p \ \text{(millions de tours)}",
                     "p = 3 pour les roulements à billes, p = 10/3 pour les roulements à rouleaux"),
                    (r"L_{10h} = \frac{10^6}{60\,n} \left(\frac{C}{P}\right)^p \ \text{(heures)}", "n en tr/min"),
                    (r"P = X F_r + Y F_a", "Charge équivalente (X, Y donnés par le fabricant)"),
                ],
            },
            {
                "titre": "Lubrification",
                "contenu": """
Rôles du lubrifiant : **réduire le frottement et l'usure, évacuer la chaleur, protéger de la corrosion,
étancher contre les polluants**.

- **Huiles** : classées par viscosité cinématique à 40 °C (**ISO VG** 32, 46, 68, 100, 220, 320…).
  Elles conviennent aux hautes vitesses et aux fortes températures (refroidissement).
- **Graisses** : huile + épaississant (savon de lithium, calcium, polyurée…), classées par consistance
  **NLGI** (000 très fluide → 6 très dure ; **NLGI 2** est le grade le plus courant).

**Bonnes pratiques** :
- Ne pas mélanger des graisses d'épaississants incompatibles.
- Ne pas sur-graisser : échauffement et détérioration des joints. Remplir environ **30 à 50 %** de l'espace libre.
- Nettoyer le graisseur avant d'injecter ; utiliser un code couleur par lubrifiant.
- Analyser l'huile périodiquement (viscosité, eau, particules, métaux d'usure).
""",
            },
        ],
        "illustration": "roulement",
        "a_retenir": [
            "L10 = (C/P)^p, p = 3 (billes) ou 10/3 (rouleaux) ; 90 % de survie.",
            "Charge × 2 → durée de vie ÷ 8 (billes).",
            "Huiles : ISO VG ; graisses : NLGI (grade 2 courant).",
            "Lubrification et contamination = principales causes de défaillance prématurée.",
        ],
    },
    # ------------------------------------------------------------------ 8
    {
        "id": "electrotech",
        "titre": "Moteur asynchrone et électrotechnique",
        "icone": "⚡",
        "niveau": "Intermédiaire",
        "duree": 30,
        "objectifs": [
            "Calculer la vitesse de synchronisme et le glissement",
            "Calculer puissance, rendement et couple d'un moteur triphasé",
            "Connaître les contrôles de maintenance d'un moteur",
        ],
        "sections": [
            {
                "titre": "Principe et plaque signalétique",
                "contenu": """
Le **moteur asynchrone triphasé** est le moteur le plus répandu dans l'industrie. Le stator crée un
champ tournant à la **vitesse de synchronisme ns** ; le rotor tourne légèrement moins vite :
c'est le **glissement**.

La plaque signalétique indique : puissance **utile** (mécanique) Pu, tensions (ex. 230 V Δ / 400 V Y),
intensité, cos φ, vitesse nominale, rendement, indice de protection (IP55), classe d'isolation (F, H).

| Fréquence 50 Hz | p = 1 | p = 2 | p = 3 | p = 4 |
|---|---|---|---|---|
| ns (tr/min) | 3 000 | 1 500 | 1 000 | 750 |
""",
                "formules": [
                    (r"n_s = \frac{60 f}{p}", "f : fréquence (Hz), p : nombre de paires de pôles"),
                    (r"g = \frac{n_s - n}{n_s}", "Glissement (typiquement 2 à 6 %)"),
                ],
            },
            {
                "titre": "Puissances et couple",
                "contenu": "",
                "formules": [
                    (r"P_a = \sqrt{3}\, U\, I \cos\varphi", "Puissance absorbée (U : tension entre phases)"),
                    (r"\eta = \frac{P_u}{P_a}", "Rendement"),
                    (r"C_u = \frac{P_u}{\Omega} \quad \text{avec} \quad \Omega = \frac{2\pi n}{60}", "Couple utile (N·m)"),
                ],
            },
            {
                "titre": "Maintenance des moteurs électriques",
                "contenu": """
- **Mesure d'isolement** (mégohmmètre, 500 V ou 1 000 V continu) entre enroulements et masse :
  valeur minimale usuelle ≈ **1 MΩ** (et indice de polarisation > 2 pour les machines importantes).
- **Équilibre des courants** sur les trois phases (déséquilibre > 10 % = anomalie).
- **Thermographie** du bornier et des connexions (serrages).
- **Analyse vibratoire** des roulements et mesure de l'alignement avec la machine entraînée.
- **Nettoyage** des ailettes et du ventilateur (refroidissement).
- Vérification de la **protection thermique** (réglage du relais ≈ intensité nominale).
""",
                "encadre": "⚠️ Toute intervention sur un moteur impose sa consignation électrique "
                           "(voir le module Sécurité).",
            },
        ],
        "illustration": "moteur",
        "a_retenir": [
            "ns = 60 f / p ; g = (ns − n) / ns.",
            "Pa = √3 U I cos φ ; η = Pu / Pa ; C = Pu / Ω.",
            "La plaque indique la puissance utile (mécanique).",
            "Contrôles : isolement, équilibre des courants, thermographie, vibrations.",
        ],
    },
    # ------------------------------------------------------------------ 9
    {
        "id": "hydraulique",
        "titre": "Hydraulique et pneumatique",
        "icone": "💧",
        "niveau": "Intermédiaire",
        "duree": 30,
        "objectifs": [
            "Calculer la force et la vitesse d'un vérin",
            "Identifier les composants d'un circuit",
            "Diagnostiquer les pannes courantes",
        ],
        "sections": [
            {
                "titre": "Lois fondamentales",
                "contenu": """
Principe de **Pascal** : la pression appliquée à un fluide incompressible se transmet intégralement
dans toutes les directions. **1 bar = 10⁵ Pa = 0,1 MPa ≈ 10 N/cm²**.

Pour un **vérin double effet** de diamètre de piston D et de tige d :
- en **sortie**, la pression agit sur toute la surface du piston : S = π D² / 4 ;
- en **rentrée**, elle agit sur la **surface annulaire** : S = π (D² − d²) / 4 → force plus faible, vitesse plus élevée.
""",
                "formules": [
                    (r"F = p \times S", "Force (N) = pression (Pa) × surface (m²)"),
                    (r"v = \frac{Q}{S}", "Vitesse (m/s) = débit (m³/s) / surface (m²)"),
                    (r"P_{hyd} = p \times Q", "Puissance hydraulique (W)"),
                ],
            },
            {
                "titre": "Composants d'un circuit",
                "contenu": """
| Fonction | Hydraulique | Pneumatique |
|---|---|---|
| Production d'énergie | Groupe hydraulique : réservoir, pompe, moteur | Compresseur, réservoir, sécheur |
| Conditionnement | Filtres (aspiration, pression, retour), refroidisseur | FRL : Filtre, Régulateur, Lubrificateur |
| Protection | Limiteur de pression (soupape de sûreté) | Soupape de sûreté |
| Distribution | Distributeurs (4/3, 4/2…) | Distributeurs (5/2, 3/2…) |
| Réglage | Régulateurs de débit, réducteurs de pression | Régleurs de débit (échappement) |
| Actionneurs | Vérins, moteurs hydrauliques | Vérins, moteurs, ventouses |

Notation d'un distributeur **4/3** : 4 orifices, 3 positions.
""",
            },
            {
                "titre": "Pannes courantes et maintenance",
                "contenu": """
| Symptôme | Causes possibles |
|---|---|
| Vérin lent | Débit insuffisant, fuite interne (joints de piston), pompe usée, régleur fermé |
| Pression insuffisante | Limiteur mal réglé ou bloqué ouvert, pompe usée, fuite |
| Échauffement de l'huile | Laminage permanent par le limiteur, refroidisseur encrassé, viscosité inadaptée |
| Pompe bruyante | **Cavitation** (crépine colmatée, huile trop visqueuse), prise d'air à l'aspiration |
| Mouvements saccadés | Air dans le circuit, frottements, débit trop faible |

**Maintenance préventive** : surveillance du niveau et de la température, remplacement des filtres sur
indicateur de colmatage, **analyse d'huile** (classe de propreté ISO 4406), purge des condensats en pneumatique.
""",
                "encadre": "⚠️ Avant toute intervention : **consigner** la source d'énergie, **décharger les "
                           "accumulateurs** et **purger** la pression résiduelle. Ne jamais chercher une "
                           "fuite à la main : un jet d'huile sous pression peut pénétrer la peau.",
            },
        ],
        "illustration": "verin",
        "a_retenir": [
            "F = p × S ; 1 bar = 10⁵ Pa.",
            "Rentrée de tige : surface annulaire → force plus faible, vitesse plus grande.",
            "Pompe bruyante → penser cavitation ou prise d'air.",
            "Toujours décharger les accumulateurs avant intervention.",
        ],
    },
    # ------------------------------------------------------------------ 10
    {
        "id": "securite",
        "titre": "Sécurité : consignation et habilitations",
        "icone": "🦺",
        "niveau": "Débutant",
        "duree": 25,
        "objectifs": [
            "Appliquer les 5 étapes de la consignation électrique",
            "Connaître les symboles d'habilitation (NF C18-510)",
            "Consigner toutes les énergies (mécanique, fluides)",
        ],
        "sections": [
            {
                "titre": "La consignation électrique (NF C18-510)",
                "contenu": """
La consignation est l'ensemble des opérations destinées à **assurer la protection des personnes et
des ouvrages contre les conséquences d'un maintien accidentel ou d'un retour intempestif de la tension**.

1. **Séparation** de l'ouvrage de toute source d'énergie (sectionneur, coupure visible ou à coupure pleinement apparente).
2. **Condamnation** en position d'ouverture (cadenas personnel, verrouillage) + **signalisation**.
3. **Identification** de l'ouvrage sur le lieu de travail (être sûr d'intervenir sur le bon équipement).
4. **Vérification d'absence de tension (VAT)** avec un VAT normalisé, vérifié *avant et après* la mesure.
5. **Mise à la terre et en court-circuit (MALT-CCT)** des conducteurs actifs.

La **déconsignation** s'effectue en ordre inverse, après vérification que le personnel et l'outillage
sont retirés.
""",
            },
            {
                "titre": "Les habilitations électriques",
                "contenu": """
Le symbole d'habilitation s'écrit **lettre(s) + chiffre + attribut**.

- 1ʳᵉ lettre : domaine de tension — **B** (BT et TBT), **H** (HTA et HTB).
- Chiffre : **0** non-électricien (travaux non électriques), **1** exécutant électricien,
  **2** chargé de travaux.
- Lettres complémentaires : **R** intervention générale BT, **S** intervention élémentaire,
  **C** consignation, **E** opérations spécifiques (essai, mesurage, vérification, manœuvre),
  **P** photovoltaïque, **V** travaux au voisinage, **T** travaux sous tension.

Exemples : **B0** (peintre dans un local électrique), **B1V**, **B2V**, **BR** (technicien de maintenance
dépanneur), **BC** (chargé de consignation), **BE Mesurage**.

L'habilitation est délivrée par l'**employeur** après une formation et reconnaissance de l'aptitude ;
le recyclage est recommandé tous les **3 ans**.
""",
            },
            {
                "titre": "Consigner toutes les énergies (LOTO)",
                "contenu": """
La démarche **LOTO** (*Lock Out – Tag Out*) s'applique à **toutes** les énergies dangereuses :

| Énergie | Mesure de mise en sécurité |
|---|---|
| Électrique | Consignation en 5 étapes |
| Pneumatique / hydraulique | Fermeture et cadenassage de la vanne, **purge**, décharge des accumulateurs |
| Mécanique (gravité, ressorts, inertie) | Calage des charges, détente des ressorts, attente de l'arrêt complet |
| Thermique | Refroidissement, mesure de température |
| Chimique | Vidange, rinçage, inertage, mesure d'atmosphère |

Chaque intervenant pose **son propre cadenas** (moraillon multi-cadenas) et en garde la clé.
""",
                "encadre": "🛑 Règle d'or : ne jamais intervenir sur un équipement dont on n'a pas soi-même "
                           "vérifié la mise en sécurité.",
            },
        ],
        "illustration": None,
        "a_retenir": [
            "Consignation : Séparation → Condamnation → Identification → VAT → MALT-CCT.",
            "B = basse tension ; 0 non-électricien, 1 exécutant, 2 chargé de travaux ; R, C, E, V…",
            "LOTO : toutes les énergies, un cadenas par intervenant.",
        ],
    },
    # ------------------------------------------------------------------ 11
    {
        "id": "conditionnelle",
        "titre": "Maintenance conditionnelle et CND",
        "icone": "🌡️",
        "niveau": "Intermédiaire",
        "duree": 25,
        "objectifs": [
            "Connaître les techniques de surveillance d'état",
            "Comprendre la courbe P-F",
            "Définir des seuils d'alerte et d'alarme",
        ],
        "sections": [
            {
                "titre": "La courbe P-F",
                "contenu": """
Entre le moment où une défaillance devient **détectable (P, *potential failure*)** et celui où elle
survient (**F, *functional failure***), il s'écoule un intervalle **P-F**. La maintenance conditionnelle
consiste à **inspecter à une périodicité inférieure à l'intervalle P-F** (souvent la moitié) pour
détecter le défaut à temps.

Ordre typique d'apparition des symptômes d'un roulement qui se dégrade :
**ultrasons → analyse vibratoire (haute fréquence) → analyse d'huile → bruit audible → échauffement → fumée.**
Plus la technique détecte tôt, plus on a de temps pour planifier.
""",
            },
            {
                "titre": "Techniques de surveillance",
                "contenu": """
| Technique | Ce qu'elle détecte |
|---|---|
| **Analyse vibratoire** | Balourd, désalignement, roulements, engrenages, desserrage |
| **Thermographie infrarouge** | Points chauds électriques (serrages, surcharges), isolation, frottements |
| **Ultrasons** | Fuites d'air comprimé et de vapeur, décharges électriques, lubrification des roulements |
| **Analyse d'huile** | Usure (fer, cuivre…), contamination (eau, silice), dégradation du lubrifiant |
| **Analyse électrique (MCSA)** | Barres rotoriques cassées, excentricité, déséquilibre |
| **Contrôles non destructifs (CND)** | Ressuage, magnétoscopie (fissures de surface), ultrasons et radiographie (défauts internes), courants de Foucault |
""",
            },
            {
                "titre": "Thermographie : principes",
                "contenu": """
Tout corps émet un rayonnement infrarouge fonction de sa température. La caméra mesure ce rayonnement
et calcule la température en tenant compte de l'**émissivité ε** de la surface (0 < ε ≤ 1).

- Un métal brillant (ε ≈ 0,1) réfléchit beaucoup : mesure **peu fiable** → coller un adhésif ou peindre.
- Une peinture mate ou un isolant (ε ≈ 0,9) se mesure bien.
- On raisonne souvent en **écart de température (ΔT)** par rapport à un élément similaire
  (les trois phases d'un même disjoncteur, par exemple).
- Les mesures électriques se font **en charge** (idéalement > 40 % de la charge nominale).
""",
                "formules": [(r"M = \varepsilon\, \sigma\, T^4", "Loi de Stefan-Boltzmann (σ = 5,67 × 10⁻⁸ W·m⁻²·K⁻⁴, T en kelvins)")],
            },
            {
                "titre": "Seuils et tendances",
                "contenu": """
On définit pour chaque indicateur :
- un **seuil d'alerte** : on renforce la surveillance et on prépare l'intervention ;
- un **seuil d'alarme (ou de danger)** : on intervient ou on arrête la machine.

La surveillance repose sur la **tendance** : on compare chaque mesure à l'historique de la machine
(mesure de référence à l'état neuf ou après révision).
""",
            },
        ],
        "illustration": "pf",
        "a_retenir": [
            "Inspecter plus souvent que l'intervalle P-F (souvent P-F / 2).",
            "Ultrasons et vibrations détectent tôt ; échauffement et bruit, tard.",
            "Thermographie : régler l'émissivité, comparer des ΔT, mesurer en charge.",
            "Seuil d'alerte → préparer ; seuil d'alarme → intervenir.",
        ],
    },
    # ------------------------------------------------------------------ 12
    {
        "id": "organisation",
        "titre": "Organisation : GMAO, TPM, 5S et coûts",
        "icone": "🗂️",
        "niveau": "Débutant",
        "duree": 25,
        "objectifs": [
            "Comprendre le rôle d'une GMAO",
            "Connaître les 8 piliers de la TPM et les 5S",
            "Distinguer coûts directs et indirects de maintenance",
        ],
        "sections": [
            {
                "titre": "La GMAO",
                "contenu": """
La **Gestion de Maintenance Assistée par Ordinateur** centralise :
- l'**inventaire** et l'arborescence des équipements (site → ligne → machine → organe) ;
- les **demandes d'intervention (DI)** et **ordres de travail (OT)** ;
- le **plan de maintenance préventive** (gammes, périodicités) ;
- la gestion du **stock de pièces de rechange** (seuils de réapprovisionnement) ;
- l'**historique** des interventions → calcul automatique des indicateurs (MTBF, MTTR, coûts).

Cycle d'un OT : **demande → validation → préparation (pièces, outillage, consignation) → planification →
exécution → compte rendu → clôture et analyse**.
""",
            },
            {
                "titre": "TPM et 5S",
                "contenu": """
La **TPM** (*Total Productive Maintenance*) vise le « zéro panne, zéro défaut, zéro accident » en
impliquant **tout le personnel**. Ses **8 piliers** :

1. Maintenance autonome (les opérateurs assurent le niveau 1 : nettoyage, inspection, serrage, lubrification)
2. Amélioration ciblée (*Kobetsu Kaizen*) — éliminer les 6 grandes pertes
3. Maintenance planifiée
4. Formation et développement des compétences
5. Maîtrise de la conception (prise en compte de la maintenabilité dès la conception des équipements)
6. Maintenance de la qualité
7. TPM dans les services administratifs
8. Sécurité, conditions de travail et environnement

Les **5S**, base de la TPM :

| Japonais | Français | Action |
|---|---|---|
| Seiri | **Trier** | Éliminer l'inutile |
| Seiton | **Ranger** | Une place pour chaque chose |
| Seiso | **Nettoyer** | Nettoyer, c'est inspecter |
| Seiketsu | **Standardiser** | Formaliser les règles |
| Shitsuke | **Respecter / être rigoureux** | Pérenniser, auditer |
""",
            },
            {
                "titre": "Les coûts de maintenance",
                "contenu": """
- **Coûts directs** : main-d'œuvre, pièces de rechange, sous-traitance, outillage, frais de structure du service.
- **Coûts indirects (de défaillance)** : perte de production, rebuts, retards de livraison, pénalités,
  heures de production non travaillées, risques sécurité et image. Ils sont souvent **bien supérieurs**
  aux coûts directs.

Le **coût global** est minimal pour un niveau optimal de préventif : trop peu → pannes coûteuses ;
trop → interventions inutiles. Le simulateur « Optimisation du préventif » illustre ce compromis.
""",
                "formules": [(r"C_{défaillance} = C_{directs} + C_{indirects}", "")],
            },
        ],
        "illustration": None,
        "a_retenir": [
            "GMAO : équipements, DI/OT, préventif, stock, historique, indicateurs.",
            "TPM : 8 piliers, dont la maintenance autonome par les opérateurs.",
            "5S : Trier, Ranger, Nettoyer, Standardiser, Respecter.",
            "Coûts indirects de défaillance ≫ coûts directs, le plus souvent.",
        ],
    },
]

MODULES_PAR_ID = {m["id"]: m for m in MODULES}


def titre_module(module_id: str) -> str:
    m = MODULES_PAR_ID.get(module_id)
    return f"{m['icone']} {m['titre']}" if m else module_id
