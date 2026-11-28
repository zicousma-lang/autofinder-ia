"""Calculs de maintenance industrielle (fonctions pures, testées)."""
from __future__ import annotations

import math
from dataclasses import dataclass

import numpy as np

# ---------------------------------------------------------------------------
# Fiabilité, maintenabilité, disponibilité (FMD)
# ---------------------------------------------------------------------------


def mtbf(temps_bon_fonctionnement_h: float, nb_defaillances: int) -> float:
    """MTBF = temps total de bon fonctionnement / nombre de défaillances."""
    if nb_defaillances <= 0:
        raise ValueError("Le nombre de défaillances doit être positif.")
    return temps_bon_fonctionnement_h / nb_defaillances


def mttr(temps_total_reparation_h: float, nb_interventions: int) -> float:
    """MTTR = temps total de réparation / nombre d'interventions."""
    if nb_interventions <= 0:
        raise ValueError("Le nombre d'interventions doit être positif.")
    return temps_total_reparation_h / nb_interventions


def disponibilite(mtbf_h: float, mttr_h: float) -> float:
    """Disponibilité intrinsèque Di = MTBF / (MTBF + MTTR)."""
    return mtbf_h / (mtbf_h + mttr_h)


def taux_defaillance(mtbf_h: float) -> float:
    """λ = 1 / MTBF (période de vie utile, λ constant)."""
    return 1.0 / mtbf_h


def fiabilite_exp(t: float | np.ndarray, lam: float):
    """R(t) = exp(-λt) pour un taux de défaillance constant."""
    return np.exp(-lam * np.asarray(t, dtype=float))


# ---------------------------------------------------------------------------
# Loi de Weibull
# ---------------------------------------------------------------------------


def _decale(t, gamma):
    return np.clip(np.asarray(t, dtype=float) - gamma, 0.0, None)


def weibull_R(t, beta: float, eta: float, gamma: float = 0.0):
    """Fiabilité R(t) = exp(-((t-γ)/η)^β)."""
    return np.exp(-((_decale(t, gamma) / eta) ** beta))


def weibull_F(t, beta: float, eta: float, gamma: float = 0.0):
    """Fonction de répartition F(t) = 1 - R(t)."""
    return 1.0 - weibull_R(t, beta, eta, gamma)


def weibull_lambda(t, beta: float, eta: float, gamma: float = 0.0):
    """Taux de défaillance λ(t) = (β/η)·((t-γ)/η)^(β-1)."""
    x = _decale(t, gamma)
    with np.errstate(divide="ignore", invalid="ignore"):
        lam = (beta / eta) * (x / eta) ** (beta - 1)
    return np.where(np.isfinite(lam), lam, np.nan)


def weibull_f(t, beta: float, eta: float, gamma: float = 0.0):
    """Densité de probabilité f(t) = λ(t)·R(t)."""
    return np.nan_to_num(weibull_lambda(t, beta, eta, gamma)) * weibull_R(t, beta, eta, gamma)


def weibull_mtbf(beta: float, eta: float, gamma: float = 0.0) -> float:
    """MTBF = γ + η·Γ(1 + 1/β)."""
    return gamma + eta * math.gamma(1 + 1 / beta)


def phase_vie(beta: float) -> str:
    if beta < 0.95:
        return "Jeunesse (défaillances précoces, λ décroissant)"
    if beta <= 1.05:
        return "Vie utile (défaillances aléatoires, λ constant)"
    return "Vieillissement / usure (λ croissant)"


def courbe_baignoire(t: np.ndarray, duree_vie: float = 100.0) -> np.ndarray:
    """Taux de défaillance composite illustrant la courbe en baignoire."""
    t = np.asarray(t, dtype=float)
    jeunesse = weibull_lambda(np.maximum(t, 1e-6), 0.5, duree_vie * 0.05) * 0.25
    aleatoire = np.full_like(t, 0.01)
    usure = np.nan_to_num(weibull_lambda(t, 6.0, duree_vie))
    return jeunesse + aleatoire + usure


def cout_remplacement_preventif(T, beta: float, eta: float, cout_preventif: float,
                                cout_correctif: float, n_points: int = 400):
    """Coût moyen par unité de temps pour une politique de remplacement à l'âge T.

    C(T) = [Cp·R(T) + Cc·(1 - R(T))] / ∫0^T R(t) dt
    """
    T = np.atleast_1d(np.asarray(T, dtype=float))
    out = np.empty_like(T)
    for i, Ti in enumerate(T):
        grid = np.linspace(0, Ti, n_points)
        integrale = np.trapezoid(weibull_R(grid, beta, eta), grid)
        r = weibull_R(Ti, beta, eta)
        out[i] = (cout_preventif * r + cout_correctif * (1 - r)) / integrale
    return out


# ---------------------------------------------------------------------------
# TRS / OEE (NF E60-182)
# ---------------------------------------------------------------------------


@dataclass
class ResultatTRS:
    temps_requis: float
    temps_fonctionnement: float
    temps_net: float
    temps_utile: float
    disponibilite: float
    performance: float
    qualite: float
    trs: float


def trs(temps_requis_min: float, arrets_min: float, temps_cycle_theorique_s: float,
        pieces_produites: int, pieces_bonnes: int) -> ResultatTRS:
    """TRS = Disponibilité opérationnelle × Taux de performance × Taux de qualité."""
    if temps_requis_min <= 0:
        raise ValueError("Le temps requis doit être positif.")
    if pieces_bonnes > pieces_produites:
        raise ValueError("Les pièces bonnes ne peuvent dépasser les pièces produites.")
    tf = max(temps_requis_min - arrets_min, 0.0)
    tn = pieces_produites * temps_cycle_theorique_s / 60.0
    tu = pieces_bonnes * temps_cycle_theorique_s / 60.0
    d = tf / temps_requis_min
    p = tn / tf if tf > 0 else 0.0
    q = pieces_bonnes / pieces_produites if pieces_produites else 0.0
    return ResultatTRS(temps_requis_min, tf, tn, tu, d, p, q, d * p * q)


# ---------------------------------------------------------------------------
# AMDEC
# ---------------------------------------------------------------------------


def criticite(frequence: int, gravite: int, detection: int) -> int:
    """C = F × G × D."""
    for v in (frequence, gravite, detection):
        if v < 1:
            raise ValueError("Chaque note doit être ≥ 1.")
    return frequence * gravite * detection


def niveau_criticite(c: int, seuil: int = 12) -> str:
    if c >= 2 * seuil:
        return "Critique — action immédiate"
    if c >= seuil:
        return "Majeure — action planifiée"
    return "Acceptable — surveillance"


# ---------------------------------------------------------------------------
# Pareto / ABC
# ---------------------------------------------------------------------------


def pareto_abc(valeurs: dict[str, float], seuil_a: float = 0.80, seuil_b: float = 0.95):
    """Trie, calcule les pourcentages cumulés et affecte la classe A/B/C."""
    items = sorted(valeurs.items(), key=lambda kv: kv[1], reverse=True)
    total = sum(v for _, v in items) or 1.0
    cumul = 0.0
    lignes = []
    for nom, v in items:
        precedent = cumul
        cumul += v / total
        # La classe dépend de la part cumulée AVANT l'élément : le premier élément est toujours A.
        if precedent < seuil_a:
            classe = "A"
        elif precedent < seuil_b:
            classe = "B"
        else:
            classe = "C"
        lignes.append({"cause": nom, "valeur": v, "part": v / total, "cumul": cumul, "classe": classe})
    return lignes


# ---------------------------------------------------------------------------
# Vibrations
# ---------------------------------------------------------------------------

# ISO 10816-3 (vitesse efficace, mm/s) : limites A/B, B/C, C/D
ISO_10816_3 = {
    ("Groupe 2 (15–300 kW)", "Rigide"): (1.4, 2.8, 4.5),
    ("Groupe 2 (15–300 kW)", "Souple"): (2.3, 4.5, 7.1),
    ("Groupe 1 (300 kW–50 MW)", "Rigide"): (2.3, 4.5, 7.1),
    ("Groupe 1 (300 kW–50 MW)", "Souple"): (3.5, 7.1, 11.0),
}

ZONES_ISO = {
    "A": "Machine neuve ou remise en état",
    "B": "Fonctionnement acceptable sans restriction",
    "C": "Fonctionnement limité — planifier une intervention",
    "D": "Vibrations dangereuses — risque de dommage",
}


def zone_iso(v_rms: float, groupe: str, support: str) -> str:
    ab, bc, cd = ISO_10816_3[(groupe, support)]
    if v_rms < ab:
        return "A"
    if v_rms < bc:
        return "B"
    if v_rms < cd:
        return "C"
    return "D"


@dataclass
class FrequencesRoulement:
    ftf: float
    bpfo: float
    bpfi: float
    bsf: float


def frequences_roulement(f_rotation_hz: float, nb_billes: int, d_bille: float,
                         d_primitif: float, angle_contact_deg: float = 0.0) -> FrequencesRoulement:
    """Fréquences caractéristiques de défaut de roulement (bague intérieure tournante)."""
    r = (d_bille / d_primitif) * math.cos(math.radians(angle_contact_deg))
    ftf = f_rotation_hz / 2 * (1 - r)
    bpfo = nb_billes / 2 * f_rotation_hz * (1 - r)
    bpfi = nb_billes / 2 * f_rotation_hz * (1 + r)
    bsf = d_primitif / (2 * d_bille) * f_rotation_hz * (1 - r ** 2)
    return FrequencesRoulement(ftf, bpfo, bpfi, bsf)


def rms(signal: np.ndarray) -> float:
    s = np.asarray(signal, dtype=float)
    return float(np.sqrt(np.mean(s ** 2)))


def spectre(signal: np.ndarray, fs: float):
    """Spectre d'amplitude (crête) mono-latéral avec fenêtre de Hann."""
    n = len(signal)
    fenetre = np.hanning(n)
    X = np.fft.rfft(signal * fenetre)
    amp = 2 * np.abs(X) / np.sum(fenetre)
    f = np.fft.rfftfreq(n, 1 / fs)
    return f, amp


def enveloppe(signal: np.ndarray) -> np.ndarray:
    """Enveloppe du signal par transformée de Hilbert (via FFT)."""
    n = len(signal)
    X = np.fft.fft(signal)
    h = np.zeros(n)
    if n % 2 == 0:
        h[0] = h[n // 2] = 1
        h[1:n // 2] = 2
    else:
        h[0] = 1
        h[1:(n + 1) // 2] = 2
    analytique = np.fft.ifft(X * h)
    return np.abs(analytique)


DEFAUTS_VIBRATOIRES = {
    "balourd": "Balourd",
    "desalignement": "Désalignement",
    "desserrage": "Jeu / desserrage mécanique",
    "roulement_be": "Défaut de roulement (bague extérieure)",
    "engrenage": "Défaut d'engrènement",
    "electrique": "Défaut électrique (excentricité / 2×FL)",
}


def signal_machine(vitesse_tr_min: float, defauts: dict[str, float], bruit: float = 0.1,
                   fs: float = 8192.0, duree_s: float = 1.0, nb_dents: int = 23,
                   f_reseau: float = 50.0, geometrie_roulement=(9, 7.94, 39.04, 0.0),
                   graine: int | None = 0):
    """Synthétise un signal de vitesse vibratoire (mm/s) pour une machine tournante.

    `defauts` associe un type de défaut (clés de DEFAUTS_VIBRATOIRES) à une amplitude en mm/s.
    Retourne (t, signal, fr, frequences_roulement).
    """
    rng = np.random.default_rng(graine)
    t = np.arange(int(fs * duree_s)) / fs
    fr = vitesse_tr_min / 60.0
    s = np.zeros_like(t)
    a = defauts
    # niveau de fond : léger 1× toujours présent
    s += 0.3 * np.sin(2 * np.pi * fr * t)
    if a.get("balourd"):
        s += a["balourd"] * np.sin(2 * np.pi * fr * t + 0.3)
    if a.get("desalignement"):
        A = a["desalignement"]
        s += 0.5 * A * np.sin(2 * np.pi * fr * t) + A * np.sin(2 * np.pi * 2 * fr * t + 1.0)
        s += 0.3 * A * np.sin(2 * np.pi * 3 * fr * t + 0.4)
    if a.get("desserrage"):
        A = a["desserrage"]
        s += 0.4 * A * np.sin(2 * np.pi * 0.5 * fr * t)
        for k in range(1, 9):
            s += A / k ** 0.7 * np.sin(2 * np.pi * k * fr * t + 0.7 * k)
    roul = frequences_roulement(fr, *geometrie_roulement)
    if a.get("roulement_be"):
        A = a["roulement_be"]
        f_res = 2400.0  # résonance de structure excitée par les chocs
        impacts = np.zeros_like(t)
        periode = 1 / roul.bpfo
        for t0 in np.arange(0, duree_s, periode):
            dt = t - t0
            masque = dt >= 0
            impacts[masque] += np.exp(-dt[masque] * 900) * np.sin(2 * np.pi * f_res * dt[masque])
        s += A * 2.5 * impacts
    if a.get("engrenage"):
        A = a["engrenage"]
        gmf = nb_dents * fr
        mod = 1 + 0.6 * np.sin(2 * np.pi * fr * t)
        s += A * mod * np.sin(2 * np.pi * gmf * t)
    if a.get("electrique"):
        s += a["electrique"] * np.sin(2 * np.pi * 2 * f_reseau * t + 0.2)
    s += bruit * rng.standard_normal(len(t))
    return t, s, fr, roul


# ---------------------------------------------------------------------------
# Roulements
# ---------------------------------------------------------------------------


def duree_vie_L10(C_kN: float, P_kN: float, type_roulement: str = "billes") -> float:
    """L10 en millions de tours : (C/P)^p avec p = 3 (billes) ou 10/3 (rouleaux)."""
    if P_kN <= 0:
        raise ValueError("La charge équivalente doit être positive.")
    p = 3.0 if type_roulement == "billes" else 10.0 / 3.0
    return (C_kN / P_kN) ** p


def duree_vie_L10h(C_kN: float, P_kN: float, vitesse_tr_min: float,
                   type_roulement: str = "billes") -> float:
    """L10h = L10 × 10^6 / (60 × n)."""
    return duree_vie_L10(C_kN, P_kN, type_roulement) * 1e6 / (60 * vitesse_tr_min)


# ---------------------------------------------------------------------------
# Électrotechnique — moteur asynchrone triphasé
# ---------------------------------------------------------------------------


def vitesse_synchronisme(frequence_hz: float, paires_poles: int) -> float:
    """ns = 60·f / p (tr/min)."""
    return 60.0 * frequence_hz / paires_poles


def glissement(ns: float, n: float) -> float:
    """g = (ns - n) / ns."""
    return (ns - n) / ns


def puissance_absorbee_tri(U: float, I: float, cos_phi: float) -> float:
    """Pa = √3·U·I·cos φ (W)."""
    return math.sqrt(3) * U * I * cos_phi


def couple(puissance_w: float, vitesse_tr_min: float) -> float:
    """C = P / Ω avec Ω = 2πn/60 (N·m)."""
    return puissance_w / (2 * math.pi * vitesse_tr_min / 60.0)


def couple_kloss(g: np.ndarray, c_max: float, g_critique: float) -> np.ndarray:
    """Caractéristique couple/glissement simplifiée (formule de Kloss)."""
    g = np.asarray(g, dtype=float)
    with np.errstate(divide="ignore", invalid="ignore"):
        c = 2 * c_max / (g / g_critique + g_critique / g)
    return np.nan_to_num(c)


# ---------------------------------------------------------------------------
# Hydraulique / pneumatique
# ---------------------------------------------------------------------------


def force_verin(pression_bar: float, d_piston_mm: float, d_tige_mm: float = 0.0,
                sortie: bool = True, rendement: float = 1.0) -> float:
    """Force (N) d'un vérin : F = p × S × rendement."""
    p = pression_bar * 1e5
    D = d_piston_mm / 1000
    d = d_tige_mm / 1000
    surface = math.pi * D ** 2 / 4 if sortie else math.pi * (D ** 2 - d ** 2) / 4
    return p * surface * rendement


def vitesse_verin(debit_l_min: float, d_piston_mm: float, d_tige_mm: float = 0.0,
                  sortie: bool = True) -> float:
    """Vitesse de tige (m/s) : v = Q / S."""
    q = debit_l_min / 1000 / 60
    D = d_piston_mm / 1000
    d = d_tige_mm / 1000
    surface = math.pi * D ** 2 / 4 if sortie else math.pi * (D ** 2 - d ** 2) / 4
    return q / surface


def puissance_hydraulique(pression_bar: float, debit_l_min: float) -> float:
    """P = p × Q (W)."""
    return pression_bar * 1e5 * debit_l_min / 1000 / 60


# ---------------------------------------------------------------------------
# Simulation Monte-Carlo d'un équipement réparable
# ---------------------------------------------------------------------------


def simuler_vie_equipement(mtbf_h: float, mttr_h: float, horizon_h: float,
                           graine: int | None = None):
    """Alternance marche/panne : défaillances exponentielles, réparations log-normales.

    Retourne la liste des périodes (debut, fin, etat) et la disponibilité observée.
    """
    rng = np.random.default_rng(graine)
    sigma = 0.5
    mu = math.log(mttr_h) - sigma ** 2 / 2  # moyenne de la log-normale = MTTR
    t = 0.0
    periodes = []
    temps_marche = 0.0
    while t < horizon_h:
        marche = rng.exponential(mtbf_h)
        fin = min(t + marche, horizon_h)
        periodes.append((t, fin, "Marche"))
        temps_marche += fin - t
        t = fin
        if t >= horizon_h:
            break
        rep = rng.lognormal(mu, sigma)
        fin = min(t + rep, horizon_h)
        periodes.append((t, fin, "Panne"))
        t = fin
    return periodes, temps_marche / horizon_h
