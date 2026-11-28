"""Exercices pratiques : générateurs de problèmes chiffrés et études de cas.

Un générateur reçoit un `numpy.random.Generator` et renvoie un dictionnaire :
    module, titre, enonce (Markdown), tableau (liste de dicts, facultatif),
    questions : [{"label", "reponse", "unite", "tolerance"}], correction (Markdown)
`tolerance` est relative (0,02 = ±2 %).
"""
from __future__ import annotations

import math
import re

import numpy as np

from core import calculs as k


def fr(x: float, dec: int = 2) -> str:
    """Formate un nombre à la française (espace fine pour les milliers, virgule décimale)."""
    s = f"{x:,.{dec}f}".replace(",", " ").replace(".", ",")
    if "," in s:
        s = s.rstrip("0").rstrip(",")
    return s


def lire_nombre(texte: str) -> float | None:
    """Convertit une saisie utilisateur (« 1 234,5 », « 98 % », « 1.2e3 ») en nombre."""
    if texte is None:
        return None
    t = texte.strip().replace(" ", "").replace("\xa0", "").replace(" ", "").replace("%", "")
    t = t.replace(",", ".")
    if not re.fullmatch(r"[-+]?(\d+\.?\d*|\.\d+)([eE][-+]?\d+)?", t):
        return None
    return float(t)


def est_correct(saisie: float | None, attendu: float, tolerance: float) -> bool:
    if saisie is None:
        return False
    if attendu == 0:
        return abs(saisie) <= tolerance
    return abs(saisie - attendu) <= abs(attendu) * tolerance


# ---------------------------------------------------------------------------
# Générateurs
# ---------------------------------------------------------------------------


def ex_historique_fmd(rng: np.random.Generator) -> dict:
    periode = int(rng.choice([500, 600, 720, 800]))
    n = int(rng.integers(4, 7))
    durees = [float(rng.choice([1, 1.5, 2, 2.5, 3, 4, 5, 6])) for _ in range(n)]
    causes = ["Rupture courroie", "Fuite joint", "Capteur HS", "Bourrage", "Roulement",
              "Défaut variateur", "Vérin bloqué", "Fusible"]
    jours = sorted(rng.choice(np.arange(1, periode // 24), size=n, replace=False))
    tableau = [{"Jour": int(j), "Cause": causes[i % len(causes)], "Durée d'arrêt (h)": d}
               for i, (j, d) in enumerate(zip(jours, durees))]
    total_rep = sum(durees)
    tbf = periode - total_rep
    v_mttr = total_rep / n
    v_mtbf = tbf / n
    v_d = v_mtbf / (v_mtbf + v_mttr) * 100
    return {
        "module": "fmd",
        "titre": "Historique de pannes d'un convoyeur",
        "enonce": f"Un convoyeur devait fonctionner **{periode} h** sur la période. L'historique GMAO "
                  f"indique les {n} pannes suivantes (temps d'arrêt = temps de réparation). Calculez les indicateurs FMD.",
        "tableau": tableau,
        "questions": [
            {"label": "MTTR", "reponse": v_mttr, "unite": "h", "tolerance": 0.02},
            {"label": "MTBF", "reponse": v_mtbf, "unite": "h", "tolerance": 0.02},
            {"label": "Disponibilité intrinsèque", "reponse": v_d, "unite": "%", "tolerance": 0.002},
        ],
        "correction": f"""
1. Temps total de réparation : {' + '.join(fr(d) for d in durees)} = **{fr(total_rep)} h**
2. MTTR = {fr(total_rep)} / {n} = **{fr(v_mttr)} h**
3. Temps de bon fonctionnement = {periode} − {fr(total_rep)} = {fr(tbf)} h → MTBF = {fr(tbf)} / {n} = **{fr(v_mtbf)} h**
4. Dᵢ = {fr(v_mtbf)} / ({fr(v_mtbf)} + {fr(v_mttr)}) = **{fr(v_d)} %**
""",
    }


def ex_trs(rng: np.random.Generator) -> dict:
    tr = int(rng.choice([420, 450, 480]))
    arrets = int(rng.integers(20, 90))
    cycle = int(rng.choice([20, 24, 30, 36, 40]))
    tf = tr - arrets
    max_pieces = tf * 60 / cycle
    produites = int(max_pieces * rng.uniform(0.75, 0.95))
    bonnes = produites - int(rng.integers(5, max(6, produites // 15)))
    r = k.trs(tr, arrets, cycle, produites, bonnes)
    return {
        "module": "trs",
        "titre": "TRS d'une presse d'emboutissage",
        "enonce": f"Sur une équipe, le temps requis est de **{tr} min**. La presse a subi **{arrets} min** d'arrêts "
                  f"(pannes et réglages). Le temps de cycle théorique est de **{cycle} s**. "
                  f"Elle a produit **{produites} pièces**, dont **{bonnes} bonnes**.",
        "questions": [
            {"label": "Disponibilité opérationnelle Do", "reponse": r.disponibilite * 100, "unite": "%", "tolerance": 0.005},
            {"label": "Taux de performance Tp", "reponse": r.performance * 100, "unite": "%", "tolerance": 0.005},
            {"label": "Taux de qualité Tq", "reponse": r.qualite * 100, "unite": "%", "tolerance": 0.005},
            {"label": "TRS", "reponse": r.trs * 100, "unite": "%", "tolerance": 0.01},
        ],
        "correction": f"""
- Tf = {tr} − {arrets} = {fr(tf)} min → **Do = {fr(tf)} / {tr} = {fr(r.disponibilite * 100)} %**
- Tn = {produites} × {cycle} / 60 = {fr(r.temps_net)} min → **Tp = {fr(r.temps_net)} / {fr(tf)} = {fr(r.performance * 100)} %**
- **Tq = {bonnes} / {produites} = {fr(r.qualite * 100)} %**
- **TRS = Do × Tp × Tq = {fr(r.trs * 100)} %** (vérification : Tu / Tr = {fr(r.temps_utile)} / {tr})
""",
    }


def ex_roulement(rng: np.random.Generator) -> dict:
    typ = str(rng.choice(["billes", "rouleaux"]))
    C = float(rng.choice([14.0, 19.5, 25.5, 33.2, 46.2, 62.0]))
    P = round(C / float(rng.uniform(3, 9)), 1)
    n = int(rng.choice([960, 1450, 2900]))
    l10 = k.duree_vie_L10(C, P, typ)
    l10h = k.duree_vie_L10h(C, P, n, typ)
    p_txt = "3" if typ == "billes" else "10/3"
    return {
        "module": "roulements",
        "titre": "Durée de vie d'un roulement de palier",
        "enonce": f"Un roulement à **{typ}** a une charge dynamique de base **C = {fr(C, 1)} kN**. "
                  f"Il supporte une charge équivalente **P = {fr(P, 1)} kN** et tourne à **{n} tr/min**.",
        "questions": [
            {"label": "L10", "reponse": l10, "unite": "millions de tours", "tolerance": 0.02},
            {"label": "L10h", "reponse": l10h, "unite": "h", "tolerance": 0.02},
        ],
        "correction": f"""
- Exposant : p = {p_txt} (roulement à {typ})
- L10 = (C/P)^p = ({fr(C, 1)} / {fr(P, 1)})^{p_txt} = {fr(C / P, 3)}^{p_txt} = **{fr(l10, 1)} millions de tours**
- L10h = L10 × 10⁶ / (60 × n) = {fr(l10, 1)} × 10⁶ / (60 × {n}) = **{fr(l10h, 0)} h**
""",
    }


def ex_weibull(rng: np.random.Generator) -> dict:
    beta = float(rng.choice([0.7, 1.0, 1.5, 2.0, 2.5, 3.0]))
    eta = int(rng.choice([2000, 5000, 8000, 12000]))
    t = int(eta * float(rng.choice([0.25, 0.5, 0.75, 1.0])))
    R = float(k.weibull_R(t, beta, eta)) * 100
    m = k.weibull_mtbf(beta, eta)
    phase = k.phase_vie(beta)
    return {
        "module": "fmd",
        "titre": "Fiabilité d'un réducteur (loi de Weibull)",
        "enonce": f"L'analyse de l'historique d'un parc de réducteurs donne une loi de Weibull de paramètres "
                  f"**β = {fr(beta, 1)}**, **η = {eta} h**, **γ = 0**. Calculez la fiabilité à **t = {t} h** et le MTBF.\n\n"
                  f"*Valeurs utiles :* Γ(1 + 1/β) = {fr(math.gamma(1 + 1 / beta), 4)}",
        "questions": [
            {"label": f"R({t} h)", "reponse": R, "unite": "%", "tolerance": 0.01},
            {"label": "MTBF", "reponse": m, "unite": "h", "tolerance": 0.01},
        ],
        "correction": f"""
- R(t) = exp[−(t/η)^β] = exp[−({t}/{eta})^{fr(beta, 1)}] = exp(−{fr((t / eta) ** beta, 4)}) = **{fr(R)} %**
- MTBF = η × Γ(1 + 1/β) = {eta} × {fr(math.gamma(1 + 1 / beta), 4)} = **{fr(m, 0)} h**
- Interprétation : β = {fr(beta, 1)} → {phase}.
""",
    }


def ex_moteur(rng: np.random.Generator) -> dict:
    p = int(rng.choice([1, 2, 3]))
    f = 50
    ns = k.vitesse_synchronisme(f, p)
    g = float(rng.choice([0.02, 0.03, 0.04, 0.05]))
    n = round(ns * (1 - g))
    U = 400
    I = float(rng.choice([8.5, 15.2, 21.0, 28.5]))
    cos = float(rng.choice([0.80, 0.83, 0.85, 0.87]))
    eta = float(rng.choice([0.86, 0.89, 0.91]))
    Pa = k.puissance_absorbee_tri(U, I, cos)
    Pu = Pa * eta
    C = k.couple(Pu, n)
    g_reel = k.glissement(ns, n) * 100
    return {
        "module": "electrotech",
        "titre": "Moteur asynchrone d'une pompe",
        "enonce": f"Un moteur asynchrone triphasé à **{2 * p} pôles** est alimenté en **{U} V – {f} Hz**. "
                  f"Il absorbe **{fr(I, 1)} A** avec un **cos φ = {fr(cos)}** et tourne à **{n} tr/min**. "
                  f"Son rendement est **η = {fr(eta * 100, 0)} %**.",
        "questions": [
            {"label": "Vitesse de synchronisme ns", "reponse": ns, "unite": "tr/min", "tolerance": 0.001},
            {"label": "Glissement g", "reponse": g_reel, "unite": "%", "tolerance": 0.02},
            {"label": "Puissance absorbée Pa", "reponse": Pa / 1000, "unite": "kW", "tolerance": 0.01},
            {"label": "Couple utile Cu", "reponse": C, "unite": "N·m", "tolerance": 0.02},
        ],
        "correction": f"""
- {2 * p} pôles → p = {p} paire(s) : ns = 60 × {f} / {p} = **{fr(ns, 0)} tr/min**
- g = ({fr(ns, 0)} − {n}) / {fr(ns, 0)} = **{fr(g_reel)} %**
- Pa = √3 × {U} × {fr(I, 1)} × {fr(cos)} = **{fr(Pa / 1000, 3)} kW**
- Pu = η × Pa = {fr(eta)} × {fr(Pa / 1000, 3)} = {fr(Pu / 1000, 3)} kW
- Ω = 2π × {n} / 60 = {fr(2 * math.pi * n / 60, 2)} rad/s → **Cu = {fr(Pu, 0)} / {fr(2 * math.pi * n / 60, 2)} = {fr(C, 1)} N·m**
""",
    }


def ex_verin(rng: np.random.Generator) -> dict:
    D = int(rng.choice([40, 50, 63, 80, 100]))
    d = {40: 20, 50: 25, 63: 32, 80: 40, 100: 50}[D]
    pr = int(rng.choice([80, 100, 120, 150, 200]))
    Q = int(rng.choice([10, 15, 20, 30]))
    Fs = k.force_verin(pr, D) / 1000
    Fr = k.force_verin(pr, D, d, sortie=False) / 1000
    vs = k.vitesse_verin(Q, D) * 1000
    S = math.pi * (D / 1000) ** 2 / 4
    Sa = math.pi * ((D / 1000) ** 2 - (d / 1000) ** 2) / 4
    return {
        "module": "hydraulique",
        "titre": "Dimensionnement d'un vérin de bridage",
        "enonce": f"Un vérin hydraulique double effet a un piston de **D = {D} mm** et une tige de **d = {d} mm**. "
                  f"Il est alimenté à **{pr} bar** par une pompe débitant **{Q} L/min**. (Rendement supposé égal à 1.)",
        "questions": [
            {"label": "Force en sortie de tige", "reponse": Fs, "unite": "kN", "tolerance": 0.02},
            {"label": "Force en rentrée de tige", "reponse": Fr, "unite": "kN", "tolerance": 0.02},
            {"label": "Vitesse de sortie", "reponse": vs, "unite": "mm/s", "tolerance": 0.02},
        ],
        "correction": f"""
- p = {pr} bar = {fr(pr * 1e5, 0)} Pa
- S = π × {fr(D / 1000, 3)}² / 4 = {fr(S * 1e4, 3)} cm² → **F sortie = p × S = {fr(Fs, 2)} kN**
- S annulaire = π × ({fr(D / 1000, 3)}² − {fr(d / 1000, 3)}²) / 4 = {fr(Sa * 1e4, 3)} cm² → **F rentrée = {fr(Fr, 2)} kN**
- Q = {Q} L/min = {fr(Q / 60000 * 1e6, 1)} cm³/s → **v = Q / S = {fr(vs, 1)} mm/s**
""",
    }


def ex_amdec(rng: np.random.Generator) -> dict:
    modes = ["Usure des garnitures de frein", "Rupture de la chaîne", "Grippage du roulement",
             "Fuite au joint de vérin", "Défaillance du capteur de position", "Desserrage de la poulie"]
    choisis = rng.choice(modes, size=4, replace=False)
    tableau = []
    for m in choisis:
        F, G, D = (int(x) for x in rng.integers(1, 5, size=3))
        tableau.append({"Mode de défaillance": str(m), "F": F, "G": G, "D": D})
    crit = [r["F"] * r["G"] * r["D"] for r in tableau]
    seuil = 12
    nb = sum(c >= seuil for c in crit)
    return {
        "module": "amdec",
        "titre": "Exploitation d'une AMDEC machine",
        "enonce": f"Voici un extrait d'AMDEC (notes de 1 à 4). Le seuil d'action est **C ≥ {seuil}**.",
        "tableau": tableau,
        "questions": [
            {"label": "Criticité la plus élevée", "reponse": max(crit), "unite": "", "tolerance": 0},
            {"label": "Nombre de modes nécessitant une action", "reponse": nb, "unite": "", "tolerance": 0},
            {"label": "Somme des criticités", "reponse": sum(crit), "unite": "", "tolerance": 0},
        ],
        "correction": "\n".join(f"- {r['Mode de défaillance']} : C = {r['F']} × {r['G']} × {r['D']} = **{c}**"
                                f"{' → action' if c >= seuil else ''}" for r, c in zip(tableau, crit))
                      + f"\n\nCriticité maximale : **{max(crit)}** · modes à traiter : **{nb}** · somme : **{sum(crit)}**",
    }


def ex_vibration(rng: np.random.Generator) -> dict:
    N = int(rng.choice([1480, 1490, 2950, 2960, 985]))
    n_billes = int(rng.choice([8, 9, 10]))
    d = float(rng.choice([7.94, 9.53, 12.7]))
    D = round(d * float(rng.uniform(4.2, 5.2)), 1)
    frq = N / 60
    roul = k.frequences_roulement(frq, n_billes, d, D)
    return {
        "module": "vibrations",
        "titre": "Fréquences caractéristiques d'un roulement",
        "enonce": f"Un ventilateur tourne à **{N} tr/min**. Son roulement côté accouplement possède **{n_billes} billes** "
                  f"de diamètre **d = {fr(d)} mm** sur un diamètre primitif **D = {fr(D, 1)} mm** (angle de contact nul). "
                  "Calculez les fréquences à rechercher dans le spectre.",
        "questions": [
            {"label": "Fréquence de rotation fr", "reponse": frq, "unite": "Hz", "tolerance": 0.01},
            {"label": "BPFO (bague extérieure)", "reponse": roul.bpfo, "unite": "Hz", "tolerance": 0.02},
            {"label": "BPFI (bague intérieure)", "reponse": roul.bpfi, "unite": "Hz", "tolerance": 0.02},
        ],
        "correction": f"""
- fr = {N} / 60 = **{fr(frq)} Hz** ; rapport d/D = {fr(d / D, 4)}
- BPFO = (n/2) × fr × (1 − d/D) = {fr(n_billes / 2, 1)} × {fr(frq)} × {fr(1 - d / D, 4)} = **{fr(roul.bpfo)} Hz**
- BPFI = (n/2) × fr × (1 + d/D) = {fr(n_billes / 2, 1)} × {fr(frq)} × {fr(1 + d / D, 4)} = **{fr(roul.bpfi)} Hz**
- Remarque : BPFO + BPFI = n × fr = {fr(n_billes * frq)} Hz (vérification rapide).
""",
    }


def ex_pareto(rng: np.random.Generator) -> dict:
    causes = ["Bourrages", "Capteurs", "Pneumatique", "Électrique", "Mécanique", "Réglages", "Lubrification", "Divers"]
    valeurs = sorted((int(x) for x in rng.integers(5, 40, size=len(causes))), reverse=True)
    valeurs[0] *= 4
    valeurs[1] *= 3
    data = dict(zip(causes, (int(v) for v in rng.permutation(valeurs))))
    lignes = k.pareto_abc(data)
    nb_a = sum(l["classe"] == "A" for l in lignes)
    cumul2 = lignes[1]["cumul"] * 100
    total = sum(data.values())
    tableau = [{"Famille de panne": c, "Temps d'arrêt (min)": v} for c, v in data.items()]
    return {
        "module": "analyse_pannes",
        "titre": "Analyse de Pareto des arrêts d'une ligne",
        "enonce": "Les temps d'arrêt cumulés d'une ligne d'embouteillage sur un mois sont les suivants. "
                  "Réalisez l'analyse ABC (A jusqu'à 80 % du cumul, B jusqu'à 95 %). "
                  "*Règle : un élément est en classe A si le cumul **avant** lui est inférieur à 80 %.*",
        "tableau": tableau,
        "questions": [
            {"label": "Temps d'arrêt total", "reponse": total, "unite": "min", "tolerance": 0},
            {"label": "% cumulé des 2 premières familles", "reponse": cumul2, "unite": "%", "tolerance": 0.01},
            {"label": "Nombre de familles en classe A", "reponse": nb_a, "unite": "", "tolerance": 0},
        ],
        "correction": "Classement décroissant :\n\n| Rang | Famille | Arrêt | % | % cumulé | Classe |\n|---|---|---|---|---|---|\n"
                      + "\n".join(f"| {i + 1} | {l['cause']} | {l['valeur']:.0f} | {fr(l['part'] * 100, 1)} | "
                                  f"{fr(l['cumul'] * 100, 1)} | **{l['classe']}** |" for i, l in enumerate(lignes)),
    }


GENERATEURS = {
    "Historique de pannes → MTBF, MTTR, D": ex_historique_fmd,
    "Loi de Weibull → R(t), MTBF": ex_weibull,
    "Calcul du TRS": ex_trs,
    "Exploitation d'une AMDEC": ex_amdec,
    "Analyse de Pareto (ABC)": ex_pareto,
    "Fréquences de défaut de roulement": ex_vibration,
    "Durée de vie L10 d'un roulement": ex_roulement,
    "Moteur asynchrone : ns, g, Pa, couple": ex_moteur,
    "Vérin hydraulique : forces et vitesse": ex_verin,
}

# ---------------------------------------------------------------------------
# Études de cas (diagnostic qualitatif)
# ---------------------------------------------------------------------------

ETUDES_DE_CAS = [
    {
        "module": "hydraulique",
        "titre": "Pompe centrifuge bruyante",
        "situation": "Une pompe centrifuge de transfert émet un bruit de « graviers » depuis que le niveau de la cuve "
                     "d'aspiration a baissé. La pression de refoulement fluctue et le débit diminue. Les vibrations "
                     "montrent un bruit large bande en haute fréquence.",
        "question": "Quelle est la cause la plus probable ?",
        "options": ["Balourd de la roue", "Cavitation (NPSH disponible insuffisant)", "Désalignement de l'accouplement",
                    "Défaut d'isolement du moteur"],
        "reponse": 1,
        "explication": "La baisse du niveau d'aspiration réduit le NPSH disponible : des bulles de vapeur se forment puis implosent "
                       "(bruit de graviers, bruit large bande, érosion de la roue). Action : rétablir le niveau, vérifier la crépine, "
                       "réduire les pertes de charge à l'aspiration.",
    },
    {
        "module": "vibrations",
        "titre": "Ventilateur après remplacement des pales",
        "situation": "Après le remplacement de deux pales d'un ventilateur de 45 kW, le niveau vibratoire radial est passé de "
                     "1,8 à 6,2 mm/s. Le spectre montre un pic dominant à 1× ; la composante axiale est faible ; la phase est stable.",
        "question": "Quel diagnostic posez-vous ?",
        "options": ["Désalignement", "Balourd", "Défaut de roulement", "Résonance de la structure uniquement"],
        "reponse": 1,
        "explication": "Pic 1× radial, phase stable, apparition après modification du rotor : balourd typique. "
                       "Action : équilibrage sur site. Le niveau de 6,2 mm/s place la machine en zone D (groupe 2, rigide).",
    },
    {
        "module": "vibrations",
        "titre": "Motopompe après changement de moteur",
        "situation": "Un moteur a été remplacé la veille. On mesure des vibrations élevées à 2× sur les paliers côté accouplement, "
                     "avec une composante axiale importante. Les températures des paliers côté accouplement augmentent.",
        "question": "Quelle est la cause la plus probable ?",
        "options": ["Désalignement de l'accouplement", "Défaut électrique", "Cavitation", "Jeu dans les fixations du capot"],
        "reponse": 0,
        "explication": "2× + axial + échauffement côté accouplement après un remontage : désalignement. "
                       "Action : réaligner (laser ou comparateurs), vérifier l'absence de « pied boiteux ».",
    },
    {
        "module": "electrotech",
        "titre": "Moteur qui disjoncte au démarrage",
        "situation": "Un moteur de convoyeur disjoncte systématiquement au démarrage depuis un lavage de l'atelier au jet. "
                     "Le moteur tourne librement à la main. La mesure au mégohmmètre entre une phase et la masse donne 0,15 MΩ.",
        "question": "Que concluez-vous ?",
        "options": ["Le relais thermique est mal réglé", "Défaut d'isolement dû à l'humidité",
                    "Le convoyeur est bloqué", "La fréquence réseau est incorrecte"],
        "reponse": 1,
        "explication": "0,15 MΩ est très inférieur au minimum usuel de 1 MΩ. L'eau a pénétré le bornier ou le bobinage. "
                       "Action : étuvage du moteur, contrôle du presse-étoupe et de l'indice de protection, nouvelle mesure avant remise en service.",
    },
    {
        "module": "hydraulique",
        "titre": "Huile hydraulique qui chauffe",
        "situation": "La température de l'huile d'une presse hydraulique atteint 75 °C en fin de journée (contre 50 °C habituellement). "
                     "On entend un sifflement continu au niveau du bloc foré, même lorsque la presse est à l'arrêt en position haute.",
        "question": "Quelle est la cause la plus probable ?",
        "options": ["Huile trop fluide uniquement", "Le débit de la pompe passe en permanence par le limiteur de pression (laminage)",
                    "Le vérin est trop gros", "Le filtre retour est neuf"],
        "reponse": 1,
        "explication": "Un sifflement permanent indique un laminage : l'énergie hydraulique se transforme en chaleur. "
                       "Causes possibles : distributeur sans mise à la bâche au neutre, limiteur mal taré, fuite interne. "
                       "Vérifier aussi le refroidisseur.",
    },
    {
        "module": "conditionnelle",
        "titre": "Point chaud dans une armoire",
        "situation": "Lors d'une thermographie en charge, la phase L2 d'un disjoncteur présente 68 °C, contre 41 °C pour L1 et L3. "
                     "Les intensités mesurées sur les trois phases sont équilibrées.",
        "question": "Quelle est l'origine la plus probable ?",
        "options": ["Surcharge générale du départ", "Mauvais serrage ou connexion oxydée sur L2", "Émissivité mal réglée",
                    "Température ambiante trop élevée"],
        "reponse": 1,
        "explication": "Les courants étant équilibrés, l'échauffement localisé (ΔT ≈ 27 °C) traduit une résistance de contact élevée : "
                       "connexion desserrée ou oxydée. Action : consigner, resserrer au couple, nettoyer, puis contrôler à nouveau.",
    },
    {
        "module": "roulements",
        "titre": "Roulement qui chauffe après graissage",
        "situation": "Un technicien a regraissé un palier en injectant de la graisse « jusqu'à ce qu'elle ressorte ». "
                     "Depuis, le palier atteint 95 °C (contre 60 °C), sans bruit anormal. Les vibrations sont stables.",
        "question": "Quelle est la cause probable ?",
        "options": ["Manque de graisse", "Sur-graissage : brassage excessif de la graisse", "Défaut de bague extérieure", "Balourd"],
        "reponse": 1,
        "explication": "Un excès de graisse est brassé par les éléments roulants et provoque un échauffement. "
                       "Action : purger l'excès, respecter la quantité calculée (souvent 30 à 50 % de l'espace libre).",
    },
    {
        "module": "securite",
        "titre": "Intervention sur un convoyeur",
        "situation": "Un technicien doit remplacer un rouleau de convoyeur entraîné par un moteur électrique, avec un tendeur "
                     "pneumatique de bande. Il a ouvert et cadenassé le sectionneur du moteur, puis vérifié l'absence de tension.",
        "question": "Que manque-t-il avant d'intervenir ?",
        "options": ["Rien, il peut intervenir", "Consigner et purger l'énergie pneumatique du tendeur",
                    "Démarrer le convoyeur pour tester", "Retirer son cadenas"], "reponse": 1,
        "explication": "La démarche LOTO concerne toutes les énergies. Le tendeur pneumatique conserve de l'énergie (bande tendue, "
                       "vérin sous pression) : il faut fermer et cadenasser la vanne, purger, et vérifier l'absence de pression.",
    },
]

# Étapes de la consignation électrique (ordre correct)
ETAPES_CONSIGNATION = [
    "Séparation de l'ouvrage des sources de tension",
    "Condamnation en position d'ouverture et signalisation",
    "Identification de l'ouvrage sur le lieu de travail",
    "Vérification d'absence de tension (VAT)",
    "Mise à la terre et en court-circuit (MALT-CCT)",
]
