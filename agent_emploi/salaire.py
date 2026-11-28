"""Conversion brut -> net (France) pour filtrer les offres d'emploi.

Hypothèses (estimation, net AVANT prélèvement à la source) :
- non-cadre : net ≈ 78 % du brut (≈ 22 % de cotisations salariales)
- cadre     : net ≈ 75 % du brut (≈ 25 % de cotisations salariales)
- intérim   : +10 % d'indemnité de fin de mission + 10 % d'indemnité de congés payés
  (soit ×1,21 sur le brut horaire/mensuel affiché)

Usage :
    python salaire.py 3700            # brut mensuel
    python salaire.py 42000 --annuel  # brut annuel (lissé sur 12 mois)
    python salaire.py 3400 --interim
    python salaire.py --seuil         # brut minimum pour 2 900 € net/mois
"""
from __future__ import annotations

import argparse

NET_MIN = 2900  # € net / mois visé
TAUX = {"non-cadre": 0.78, "cadre": 0.75}


def brut_vers_net(brut_mensuel: float, statut: str = "non-cadre", interim: bool = False) -> float:
    if interim:
        brut_mensuel *= 1.21
    return brut_mensuel * TAUX[statut]


def brut_min_pour(net: float = NET_MIN, statut: str = "non-cadre") -> float:
    return net / TAUX[statut]


def main() -> None:
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("brut", nargs="?", type=float, help="montant brut")
    p.add_argument("--annuel", action="store_true", help="le montant est un brut annuel")
    p.add_argument("--cadre", action="store_true", help="statut cadre (75 %)")
    p.add_argument("--interim", action="store_true", help="ajoute IFM + ICCP (×1,21)")
    p.add_argument("--seuil", action="store_true", help="affiche le brut minimum pour 2 900 € net")
    a = p.parse_args()
    statut = "cadre" if a.cadre else "non-cadre"

    if a.seuil or a.brut is None:
        for s in TAUX:
            m = brut_min_pour(statut=s)
            print(f"{s:9} : ≥ {m:,.0f} € brut/mois  ≈ {m * 12:,.0f} € brut/an  → {NET_MIN} € net/mois")
        return

    mensuel = a.brut / 12 if a.annuel else a.brut
    net = brut_vers_net(mensuel, statut, a.interim)
    ok = "OK ✅" if net >= NET_MIN else f"trop bas ❌ (il manque {NET_MIN - net:,.0f} €)"
    print(f"{mensuel:,.0f} € brut/mois ({statut}{', intérim' if a.interim else ''}) ≈ {net:,.0f} € net/mois → {ok}")


if __name__ == "__main__":
    main()
