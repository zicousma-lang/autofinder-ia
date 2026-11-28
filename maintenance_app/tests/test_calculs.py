import math

import numpy as np
import pytest

from core import calculs as k


def test_fmd_exemple_du_cours():
    assert k.mttr(16, 4) == 4
    assert k.mtbf(1184, 4) == 296
    assert k.disponibilite(296, 4) == pytest.approx(0.98667, rel=1e-4)
    assert k.taux_defaillance(500) == pytest.approx(2e-3)


def test_fmd_erreurs():
    with pytest.raises(ValueError):
        k.mtbf(100, 0)
    with pytest.raises(ValueError):
        k.mttr(100, 0)


def test_exponentielle_r_mtbf():
    assert float(k.fiabilite_exp(300, 1 / 300)) == pytest.approx(math.exp(-1))


def test_weibull_proprietes():
    # β = 1 : loi exponentielle, MTBF = η
    assert k.weibull_mtbf(1, 1000) == pytest.approx(1000)
    # à t = η, F = 63,2 % quel que soit β
    for beta in (0.5, 1, 2, 3.5):
        assert float(k.weibull_F(1000, beta, 1000)) == pytest.approx(1 - math.exp(-1))
    # λ croissant si β > 1, décroissant si β < 1
    t = np.array([100.0, 500.0, 900.0])
    assert np.all(np.diff(k.weibull_lambda(t, 2.5, 1000)) > 0)
    assert np.all(np.diff(k.weibull_lambda(t, 0.6, 1000)) < 0)
    # γ décale la courbe
    assert float(k.weibull_R(200, 2, 1000, 300)) == 1.0
    assert k.weibull_mtbf(2, 1000, 300) == pytest.approx(300 + 1000 * math.gamma(1.5))


def test_cout_preventif_optimum_si_usure():
    T = np.linspace(500, 20000, 200)
    c = k.cout_remplacement_preventif(T, 3.0, 8000, 500, 5000)
    i = int(np.argmin(c))
    assert 0 < i < len(T) - 1  # optimum intérieur
    # β = 1 : le coût décroît toujours (pas d'optimum fini)
    c1 = k.cout_remplacement_preventif(T, 1.0, 8000, 500, 5000)
    assert np.all(np.diff(c1) < 0)


def test_trs_exemple_du_cours():
    r = k.trs(480, 60, 30, 700, 680)
    assert r.disponibilite == pytest.approx(420 / 480)
    assert r.performance == pytest.approx(350 / 420)
    assert r.qualite == pytest.approx(680 / 700)
    assert r.trs == pytest.approx(r.temps_utile / 480)
    assert r.trs == pytest.approx(0.7083, abs=1e-3)
    with pytest.raises(ValueError):
        k.trs(480, 0, 30, 10, 11)


def test_criticite():
    assert k.criticite(3, 4, 2) == 24
    assert k.niveau_criticite(24).startswith("Critique")
    assert k.niveau_criticite(12).startswith("Majeure")
    assert k.niveau_criticite(8).startswith("Acceptable")
    with pytest.raises(ValueError):
        k.criticite(0, 1, 1)


def test_pareto_abc():
    lignes = k.pareto_abc({"a": 50, "b": 30, "c": 10, "d": 6, "e": 4})
    assert [l["cause"] for l in lignes] == ["a", "b", "c", "d", "e"]
    assert [l["classe"] for l in lignes] == ["A", "A", "B", "B", "C"]
    assert lignes[-1]["cumul"] == pytest.approx(1.0)


def test_zones_iso():
    g = "Groupe 2 (15–300 kW)"
    assert k.zone_iso(1.0, g, "Rigide") == "A"
    assert k.zone_iso(2.0, g, "Rigide") == "B"
    assert k.zone_iso(3.6, g, "Rigide") == "C"
    assert k.zone_iso(6.2, g, "Rigide") == "D"


def test_frequences_roulement():
    r = k.frequences_roulement(25, 9, 7.94, 39.04)
    assert r.bpfo + r.bpfi == pytest.approx(9 * 25)
    assert r.ftf == pytest.approx(r.bpfo / 9)
    assert r.bpfo < r.bpfi


def test_spectre_retrouve_un_sinus():
    fs = 4096
    t = np.arange(fs) / fs
    s = 3.0 * np.sin(2 * np.pi * 50 * t)
    f, a = k.spectre(s, fs)
    i = int(np.argmax(a))
    assert f[i] == pytest.approx(50)
    assert a[i] == pytest.approx(3.0, rel=0.02)
    assert k.rms(s) == pytest.approx(3 / math.sqrt(2), rel=1e-3)


def test_enveloppe_sinus_module():
    fs = 8192
    t = np.arange(fs) / fs
    s = (1 + 0.5 * np.sin(2 * np.pi * 10 * t)) * np.sin(2 * np.pi * 1000 * t)
    env = k.enveloppe(s)
    assert env[1000:7000].max() == pytest.approx(1.5, rel=0.02)
    assert env[1000:7000].min() == pytest.approx(0.5, rel=0.05)


@pytest.mark.parametrize("defaut,mult", [("balourd", 1), ("desalignement", 2)])
def test_signal_machine_signature(defaut, mult):
    t, s, fr, _ = k.signal_machine(1500, {defaut: 4.0}, bruit=0.05)
    f, a = k.spectre(s, 8192)
    assert f[int(np.argmax(a))] == pytest.approx(mult * fr, abs=1.0)


def test_signal_engrenage_gmf():
    t, s, fr, _ = k.signal_machine(1500, {"engrenage": 3.0}, bruit=0.05)
    f, a = k.spectre(s, 8192)
    assert f[int(np.argmax(a))] == pytest.approx(23 * fr, abs=1.0)


def test_roulement_L10():
    assert k.duree_vie_L10(30, 3) == pytest.approx(1000)
    assert k.duree_vie_L10(30, 3, "rouleaux") == pytest.approx(10 ** (10 / 3))
    assert k.duree_vie_L10h(30, 3, 1000) == pytest.approx(1000 * 1e6 / 60000)
    # doubler la charge divise la durée de vie par 8 (billes)
    assert k.duree_vie_L10(30, 3) / k.duree_vie_L10(30, 6) == pytest.approx(8)


def test_moteur():
    assert k.vitesse_synchronisme(50, 2) == 1500
    assert k.glissement(1500, 1440) == pytest.approx(0.04)
    assert k.puissance_absorbee_tri(400, 10, 0.85) == pytest.approx(5889, rel=1e-3)
    assert k.couple(11000, 1460) == pytest.approx(71.95, rel=1e-3)
    g = np.linspace(0.001, 1, 500)
    c = k.couple_kloss(g, 100, 0.2)
    assert c.max() == pytest.approx(100, rel=1e-3)


def test_hydraulique():
    assert k.force_verin(100, 50) == pytest.approx(19635, rel=1e-3)
    assert k.force_verin(100, 50, 25, sortie=False) < k.force_verin(100, 50)
    assert k.vitesse_verin(30, 50, 25, sortie=False) > k.vitesse_verin(30, 50)
    assert k.puissance_hydraulique(200, 30) == pytest.approx(10000)


def test_simulation_converge():
    _, d = k.simuler_vie_equipement(100, 5, 200000, graine=1)
    assert d == pytest.approx(k.disponibilite(100, 5), abs=0.01)
