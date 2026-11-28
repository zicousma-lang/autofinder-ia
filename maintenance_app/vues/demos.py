"""Démonstrations éducatives interactives (simulateurs)."""
from __future__ import annotations

import numpy as np
import pandas as pd
import plotly.graph_objects as go
import streamlit as st

from core import calculs as k
from core import graphiques as g
from contenu.exercices import fr


def _pc(fig):
    st.plotly_chart(fig, config={"displaylogo": False})


# ---------------------------------------------------------------------------

def demo_baignoire(p: str = "") -> None:
    st.markdown("Le taux de défaillance d'un équipement suit trois phases. Déplacez la durée de vie pour voir la courbe s'étirer.")
    duree = st.slider("Durée de vie avant usure (unités de temps)", 50, 300, 100, 10, key=f"{p}bg")
    _pc(g.fig_baignoire(duree))
    c1, c2, c3 = st.columns(3)
    c1.info("**Jeunesse**\n\nRodage, contrôle réception, déverminage.")
    c2.success("**Vie utile**\n\nConditionnel, correctif maîtrisé.")
    c3.error("**Usure**\n\nPréventif systématique, remplacement.")


def demo_weibull(p: str = "") -> None:
    c1, c2, c3 = st.columns(3)
    beta = c1.slider("β — paramètre de forme", 0.3, 5.0, 2.0, 0.1, key=f"{p}wb")
    eta = c2.slider("η — paramètre d'échelle (h)", 500, 20000, 5000, 500, key=f"{p}we")
    gamma = c3.slider("γ — paramètre de position (h)", 0, 5000, 0, 250, key=f"{p}wg")
    _pc(g.fig_weibull(beta, eta, gamma))
    m = k.weibull_mtbf(beta, eta, gamma)
    a, b, c = st.columns(3)
    a.metric("MTBF", f"{fr(m, 0)} h")
    b.metric("R(MTBF)", f"{fr(float(k.weibull_R(m, beta, eta, gamma)) * 100, 1)} %")
    c.metric("Durée B10 (10 % de défaillances)", f"{fr(gamma + eta * (-np.log(0.9)) ** (1 / beta), 0)} h")
    st.caption(f"Phase identifiée : **{k.phase_vie(beta)}**")


def demo_montecarlo(p: str = "") -> None:
    st.markdown("Simulez la vie d'un équipement réparable : les pannes arrivent au hasard (loi exponentielle de moyenne "
                "MTBF), les réparations durent en moyenne MTTR. Observez la disponibilité mesurée converger vers la valeur théorique.")
    c1, c2, c3 = st.columns(3)
    mtbf = c1.slider("MTBF (h)", 20, 500, 120, 10, key=f"{p}mcb")
    mttr = c2.slider("MTTR (h)", 1, 50, 8, 1, key=f"{p}mcr")
    horizon = c3.select_slider("Durée observée (h)", [500, 1000, 2000, 5000, 10000], 2000, key=f"{p}mch")
    if st.button("🎲 Nouvelle simulation", key=f"{p}mcgo"):
        st.session_state[f"{p}mcseed"] = int(np.random.default_rng().integers(1e9))
    graine = st.session_state.get(f"{p}mcseed", 42)
    periodes, d_obs = k.simuler_vie_equipement(mtbf, mttr, horizon, graine)
    d_th = k.disponibilite(mtbf, mttr)
    pannes = [x for x in periodes if x[2] == "Panne"]
    a, b, c = st.columns(3)
    a.metric("Disponibilité théorique", f"{fr(d_th * 100, 1)} %")
    b.metric("Disponibilité observée", f"{fr(d_obs * 100, 1)} %", f"{fr((d_obs - d_th) * 100, 1)} pt")
    c.metric("Nombre de pannes", len(pannes))
    _pc(g.fig_simulation(periodes, horizon))
    _pc(g.fig_convergence(periodes, horizon, d_th))
    if pannes:
        mtbf_obs = sum(f - d for d, f, e in periodes if e == "Marche") / len(pannes)
        mttr_obs = sum(f - d for d, f, _ in pannes) / len(pannes)
        st.caption(f"MTBF observé : {fr(mtbf_obs, 0)} h · MTTR observé : {fr(mttr_obs, 1)} h. "
                   "Sur une courte période, l'écart à la théorie peut être important : il faut un historique suffisant "
                   "pour que les indicateurs soient représentatifs.")


def demo_optimisation(p: str = "") -> None:
    st.markdown("À partir de quelle périodicité le **remplacement préventif** d'une pièce devient-il rentable ? "
                "Le coût moyen par heure combine les remplacements préventifs (coût Cp) et les pannes (coût Cc).")
    c1, c2, c3, c4 = st.columns(4)
    beta = c1.slider("β", 0.5, 5.0, 3.0, 0.1, key=f"{p}opb")
    eta = c2.slider("η (h)", 1000, 20000, 8000, 500, key=f"{p}ope")
    cp = c3.number_input("Coût préventif Cp (€)", 100, 100000, 500, 100, key=f"{p}opcp")
    cc = c4.number_input("Coût d'une panne Cc (€)", 100, 500000, 5000, 500, key=f"{p}opcc")
    fig, T_opt, c_opt, c_corr = g.fig_cout_preventif(beta, eta, cp, cc)
    _pc(fig)
    a, b, c = st.columns(3)
    a.metric("Périodicité optimale T*", f"{fr(T_opt, 0)} h")
    b.metric("Coût à T*", f"{fr(c_opt, 3)} €/h")
    gain = (1 - c_opt / c_corr) * 100
    c.metric("Gain vs 100 % correctif", f"{fr(gain, 1)} %")
    if beta <= 1.05 or gain < 1:
        st.warning("Avec β ≤ 1 (pas d'usure) ou un faible écart entre Cc et Cp, le préventif systématique n'apporte "
                   "rien : mieux vaut la maintenance conditionnelle ou corrective.")
    else:
        st.success("Avec usure (β > 1) et Cc ≫ Cp, remplacer préventivement autour de T* minimise le coût global.")


def demo_trs(p: str = "") -> None:
    c1, c2, c3 = st.columns(3)
    tr = c1.number_input("Temps requis (min)", 60, 1440, 480, 10, key=f"{p}ttr")
    arrets = c2.slider("Arrêts : pannes + réglages (min)", 0, int(tr) - 10, min(60, int(tr) - 10), 5, key=f"{p}tar")
    cycle = c3.number_input("Temps de cycle théorique (s)", 1.0, 600.0, 30.0, 1.0, key=f"{p}tcy")
    tf = tr - arrets
    max_p = int(tf * 60 / cycle)
    c4, c5 = st.columns(2)
    produites = c4.slider("Pièces produites", 0, max(max_p, 1), int(max_p * 0.83), key=f"{p}tpp")
    bonnes = c5.slider("Pièces bonnes", 0, max(produites, 1), int(produites * 0.97), key=f"{p}tpb")
    bonnes = min(bonnes, produites)
    r = k.trs(tr, arrets, cycle, produites, bonnes)
    cols = st.columns(4)
    for col, (nom, v) in zip(cols, [("Disponibilité", r.disponibilite), ("Performance", r.performance),
                                    ("Qualité", r.qualite), ("TRS", r.trs)]):
        with col:
            st.plotly_chart(g.fig_jauge(v, nom, (0.6, 0.85) if nom == "TRS" else (0.8, 0.95)),
                            config={"displayModeBar": False})
    _pc(g.fig_trs_cascade(r))
    pertes = {"Disponibilité": 1 - r.disponibilite, "Performance": 1 - r.performance, "Qualité": 1 - r.qualite}
    pire = max(pertes, key=pertes.get)
    st.info(f"Levier prioritaire : **{pire}** (perte de {fr(pertes[pire] * 100, 1)} %). "
            + {"Disponibilité": "Réduire les pannes (préventif) et les temps de changement de série (SMED).",
               "Performance": "Traquer les micro-arrêts et les ralentissements de cadence.",
               "Qualité": "Analyser les causes de rebuts (Ishikawa, 5 pourquoi)."}[pire])


def demo_pareto(p: str = "") -> None:
    st.markdown("Modifiez les temps d'arrêt dans le tableau : le diagramme et les classes ABC se mettent à jour.")
    defaut = pd.DataFrame({"Cause": ["Bourrage convoyeur", "Capteur photoélectrique", "Fuite pneumatique",
                                     "Variateur en défaut", "Courroie", "Réglage étiqueteuse", "Lubrification", "Autres"],
                           "Temps d'arrêt (min)": [420, 310, 120, 85, 60, 40, 25, 15]})
    df = st.data_editor(defaut, num_rows="dynamic", width="stretch", key=f"{p}pdf")
    df = df.dropna()
    donnees = {str(c): float(v) for c, v in zip(df["Cause"], df["Temps d'arrêt (min)"]) if float(v) > 0}
    if not donnees:
        st.warning("Ajoutez au moins une cause avec un temps positif.")
        return
    lignes = k.pareto_abc(donnees)
    _pc(g.fig_pareto(lignes))
    a = [l["cause"] for l in lignes if l["classe"] == "A"]
    st.success(f"**Classe A ({len(a)} / {len(lignes)} causes)** : {', '.join(a)} → à traiter en priorité.")


def demo_amdec(p: str = "") -> None:
    st.markdown("AMDEC d'une **pompe centrifuge**. Modifiez les notes F, G, D (1 à 4) : la criticité est recalculée.")
    seuil = st.slider("Seuil de criticité", 4, 32, 12, key=f"{p}aseuil")
    defaut = pd.DataFrame({
        "Composant": ["Garniture mécanique", "Roulement palier", "Accouplement", "Roue", "Moteur"],
        "Mode": ["Fuite", "Grippage", "Usure des élastomères", "Érosion / cavitation", "Défaut d'isolement"],
        "F": [3, 2, 2, 1, 1], "G": [3, 4, 2, 3, 4], "D": [2, 3, 2, 3, 2],
    })
    df = st.data_editor(defaut, width="stretch", key=f"{p}adf", column_config={
        c: st.column_config.NumberColumn(c, min_value=1, max_value=4, step=1) for c in ("F", "G", "D")})
    df = df.dropna().copy()
    df["C"] = [k.criticite(int(f), int(gv), int(d)) for f, gv, d in zip(df["F"], df["G"], df["D"])]
    df["Décision"] = [k.niveau_criticite(c, seuil) for c in df["C"]]
    df = df.sort_values("C", ascending=False)
    st.dataframe(df, width="stretch", hide_index=True)
    _pc(g.fig_matrice_criticite(df.to_dict("records"), seuil))


def demo_vibrations(p: str = "") -> None:
    st.markdown("Composez la « santé » d'une machine tournante en ajoutant des défauts, puis observez le **signal**, "
                "le **spectre FFT** et la **sévérité ISO 10816-3**.")
    c1, c2, c3 = st.columns([1, 1, 1])
    vitesse = c1.slider("Vitesse de rotation (tr/min)", 600, 3600, 1500, 30, key=f"{p}vn")
    groupe = c2.selectbox("Classe de machine", ["Groupe 2 (15–300 kW)", "Groupe 1 (300 kW–50 MW)"], key=f"{p}vg")
    support = c3.radio("Support", ["Rigide", "Souple"], horizontal=True, key=f"{p}vs")
    st.markdown("**Amplitude des défauts (mm/s crête)**")
    cols = st.columns(3)
    defauts = {}
    valeurs_init = {"balourd": 2.0, "desalignement": 0.0, "desserrage": 0.0, "roulement_be": 0.0,
                    "engrenage": 0.0, "electrique": 0.0}
    for i, (cle, nom) in enumerate(k.DEFAUTS_VIBRATOIRES.items()):
        defauts[cle] = cols[i % 3].slider(nom, 0.0, 6.0, valeurs_init[cle], 0.1, key=f"{p}v_{cle}")
    bruit = st.slider("Bruit de fond", 0.0, 1.0, 0.1, 0.05, key=f"{p}vbruit")
    fs = 8192.0
    t, s, frq, roul = k.signal_machine(vitesse, defauts, bruit, fs=fs)
    # Sévérité : vitesse efficace dans la bande 10 Hz – 1 kHz
    X = np.fft.rfft(s)
    ff = np.fft.rfftfreq(len(s), 1 / fs)
    X[(ff < 10) | (ff > 1000)] = 0
    v_rms = k.rms(np.fft.irfft(X, n=len(s)))
    zone = k.zone_iso(v_rms, groupe, support)
    a, b, c, d = st.columns(4)
    a.metric("Fréquence de rotation", f"{fr(frq)} Hz")
    b.metric("Vitesse efficace (10–1 000 Hz)", f"{fr(v_rms)} mm/s")
    c.metric("Zone ISO 10816-3", zone)
    d.metric("BPFO du roulement", f"{fr(roul.bpfo, 1)} Hz")
    _pc(g.fig_zones_iso(v_rms, groupe, support))
    st.caption(f"Zone {zone} : {k.ZONES_ISO[zone]}")
    env = st.toggle("Afficher le spectre d'enveloppe (détection des défauts de roulement)",
                    value=defauts["roulement_be"] > 0, key=f"{p}venv")
    f_max = st.select_slider("Fréquence max affichée (Hz)", [200, 500, 1000, 2000, 4000], 1000, key=f"{p}vfmax")
    _pc(g.fig_signal_vibratoire(t, s, fs, frq, roul, f_max=f_max, montrer_enveloppe=env))
    with st.expander("🧭 Aide à la lecture du spectre"):
        st.markdown(f"""
- **1× = {fr(frq)} Hz** : balourd (et composante du désalignement)
- **2× = {fr(2 * frq)} Hz** : désalignement
- **Harmoniques 1× à 8×** et **½×** : jeu, desserrage
- **GMF = 23 × fr = {fr(23 * frq)} Hz** avec bandes latérales à ± {fr(frq)} Hz : engrènement (pignon de 23 dents)
- **100 Hz** : défaut électrique (2 × fréquence réseau de 50 Hz)
- **Résonance vers 2,4 kHz** modulée à **BPFO = {fr(roul.bpfo, 1)} Hz** : roulement (visible en enveloppe)
""")


def demo_roulement(p: str = "") -> None:
    c1, c2, c3, c4 = st.columns(4)
    typ = c1.radio("Type", ["billes", "rouleaux"], key=f"{p}rt")
    C = c2.number_input("C — charge dynamique de base (kN)", 1.0, 1000.0, 33.2, 0.1, key=f"{p}rc")
    P = c3.number_input("P — charge équivalente (kN)", 0.1, 1000.0, 5.0, 0.1, key=f"{p}rp")
    n = c4.number_input("Vitesse (tr/min)", 10, 30000, 1500, 10, key=f"{p}rn")
    l10 = k.duree_vie_L10(C, P, typ)
    l10h = k.duree_vie_L10h(C, P, n, typ)
    a, b, c = st.columns(3)
    a.metric("L10", f"{fr(l10, 1)} millions de tours")
    b.metric("L10h", f"{fr(l10h, 0)} h")
    c.metric("Soit, en service 24 h/24", f"{fr(l10h / 8760, 1)} ans")
    _pc(g.fig_duree_vie_roulement(C, P, n))
    st.caption("Échelle logarithmique : une petite variation de charge a un effet très important sur la durée de vie.")


def demo_moteur(p: str = "") -> None:
    c1, c2, c3 = st.columns(3)
    f = c1.radio("Fréquence réseau", [50, 60], horizontal=True, key=f"{p}mf")
    poles = c2.selectbox("Nombre de pôles", [2, 4, 6, 8], index=1, key=f"{p}mp")
    ns = k.vitesse_synchronisme(f, poles // 2)
    n = c3.slider("Vitesse nominale (tr/min)", int(ns * 0.9), int(ns) - 1, int(ns * 0.965), key=f"{p}mn")
    c4, c5, c6, c7 = st.columns(4)
    U = c4.number_input("Tension U (V)", 100, 1000, 400, 10, key=f"{p}mu")
    I = c5.number_input("Intensité I (A)", 0.5, 1000.0, 21.0, 0.5, key=f"{p}mi")
    cos = c6.slider("cos φ", 0.5, 1.0, 0.85, 0.01, key=f"{p}mc")
    eta = c7.slider("Rendement η", 0.5, 1.0, 0.90, 0.01, key=f"{p}me")
    pa = k.puissance_absorbee_tri(U, I, cos)
    pu = pa * eta
    cu = k.couple(pu, n)
    cols = st.columns(5)
    cols[0].metric("ns", f"{fr(ns, 0)} tr/min")
    cols[1].metric("Glissement", f"{fr(k.glissement(ns, n) * 100, 1)} %")
    cols[2].metric("Pa", f"{fr(pa / 1000, 2)} kW")
    cols[3].metric("Pu", f"{fr(pu / 1000, 2)} kW")
    cols[4].metric("Couple utile", f"{fr(cu, 1)} N·m")
    _pc(g.fig_couple_vitesse(ns, n, cu))


def demo_verin(p: str = "") -> None:
    c1, c2, c3, c4 = st.columns(4)
    D = c1.select_slider("Diamètre piston D (mm)", [25, 32, 40, 50, 63, 80, 100, 125, 160], 63, key=f"{p}hD")
    d = c2.select_slider("Diamètre tige d (mm)", [10, 12, 16, 20, 25, 32, 40, 50, 63, 70, 90],
                         32, key=f"{p}hd")
    pr = c3.slider("Pression (bar)", 1, 350, 100, key=f"{p}hp")
    Q = c4.slider("Débit (L/min)", 1, 200, 20, key=f"{p}hq")
    if d >= D:
        st.error("Le diamètre de tige doit être inférieur au diamètre du piston.")
        return
    course = 200
    pos = st.slider("Position du piston (animation de la course, mm)", 0, course, 80, key=f"{p}hpos")
    st.plotly_chart(g.fig_verin(D, d, course, pos), config={"displayModeBar": False})
    fs = k.force_verin(pr, D)
    fr_ = k.force_verin(pr, D, d, sortie=False)
    vs = k.vitesse_verin(Q, D)
    vr = k.vitesse_verin(Q, D, d, sortie=False)
    a, b, c, e = st.columns(4)
    a.metric("Force en sortie", f"{fr(fs / 1000, 2)} kN", help="≈ masse soulevable : F / 9,81")
    b.metric("Force en rentrée", f"{fr(fr_ / 1000, 2)} kN", f"{fr((fr_ / fs - 1) * 100, 0)} %")
    c.metric("Vitesse de sortie", f"{fr(vs * 1000, 1)} mm/s")
    e.metric("Vitesse de rentrée", f"{fr(vr * 1000, 1)} mm/s", f"+{fr((vr / vs - 1) * 100, 0)} %")
    st.caption(f"Masse équivalente soulevable en sortie : ≈ {fr(fs / 9.81, 0)} kg · Puissance hydraulique : "
               f"{fr(k.puissance_hydraulique(pr, Q) / 1000, 2)} kW · Temps de sortie sur {course} mm : "
               f"{fr(course / 1000 / vs, 2)} s")


def demo_pf(p: str = "") -> None:
    st.markdown("L'état d'un roulement se dégrade progressivement. Chaque technique détecte le défaut à un stade différent. "
                "Réglez la **périodicité d'inspection** : le défaut sera-t-il détecté avant la défaillance fonctionnelle F ?")
    c1, c2 = st.columns(2)
    technique = c1.selectbox("Technique de surveillance", ["Ultrasons", "Analyse vibratoire", "Analyse d'huile",
                                                            "Bruit audible", "Échauffement (toucher / thermo)"], key=f"{p}pft")
    periode = c2.slider("Périodicité d'inspection (semaines)", 1, 26, 6, key=f"{p}pfp")
    t = np.linspace(0, 40, 400)
    debut = 8.0
    F = 36.0
    etat = np.where(t < debut, 100, 100 - 85 * (np.clip(t - debut, 0, None) / (F - debut)) ** 2.2)
    detections = {"Ultrasons": 14.0, "Analyse vibratoire": 17.0, "Analyse d'huile": 22.0,
                  "Bruit audible": 30.0, "Échauffement (toucher / thermo)": 33.0}
    fig = go.Figure(go.Scatter(x=t, y=etat, line=dict(color=g.BLEU, width=3), name="État du roulement"))
    for nom, td in detections.items():
        y = float(np.interp(td, t, etat))
        fig.add_trace(go.Scatter(x=[td], y=[y], mode="markers+text", text=[nom], textposition="middle right",
                                 marker=dict(size=13 if nom == technique else 8,
                                             color=g.ORANGE if nom == technique else g.GRIS), showlegend=False))
    fig.add_vline(x=F, line_color=g.ROUGE, annotation_text="F — défaillance", annotation_position="top left")
    tP = detections[technique]
    fig.add_vrect(x0=tP, x1=F, fillcolor="rgba(234,88,12,0.10)", line_width=0,
                  annotation_text="Intervalle P-F", annotation_position="bottom")
    inspections = np.arange(0, 40, periode)
    for ti in inspections:
        fig.add_vline(x=ti, line_dash="dot", line_color=g.VERT, opacity=0.6)
    fig.update_xaxes(title="Temps (semaines)")
    fig.update_yaxes(title="État (% de la santé initiale)", range=[0, 105])
    fig.update_layout(height=400, margin=dict(l=10, r=10, t=30, b=10), hovermode="closest")
    _pc(fig)
    detectee = [ti for ti in inspections if tP <= ti < F]
    pf = F - tP
    if detectee:
        marge = F - detectee[0]
        st.success(f"✅ Défaut détecté à la semaine {fr(detectee[0], 0)} : il reste **{fr(marge, 0)} semaines** "
                   f"pour planifier l'intervention (intervalle P-F = {fr(pf, 0)} semaines).")
    else:
        st.error(f"❌ Aucune inspection ne tombe dans l'intervalle P-F ({fr(pf, 0)} semaines) : la panne survient sans "
                 "avoir été détectée. Réduisez la périodicité ou choisissez une technique plus précoce.")
    st.caption("Lignes vertes pointillées : dates d'inspection. Règle pratique : périodicité ≤ intervalle P-F / 2.")


DEMOS = {
    "baignoire": ("🛁 Courbe en baignoire", demo_baignoire, "fondamentaux"),
    "weibull": ("📉 Loi de Weibull interactive", demo_weibull, "fmd"),
    "montecarlo": ("🎲 Simulation de disponibilité (Monte-Carlo)", demo_montecarlo, "fmd"),
    "optimisation": ("💶 Optimisation du préventif", demo_optimisation, "organisation"),
    "trs": ("⚙️ Calculateur de TRS / OEE", demo_trs, "trs"),
    "pareto": ("📊 Diagramme de Pareto", demo_pareto, "analyse_pannes"),
    "matrice": ("🧩 AMDEC d'une pompe", demo_amdec, "amdec"),
    "vibrations": ("📈 Simulateur d'analyse vibratoire", demo_vibrations, "vibrations"),
    "pf": ("🌡️ Courbe P-F et périodicité d'inspection", demo_pf, "conditionnelle"),
    "roulement": ("🛞 Durée de vie d'un roulement", demo_roulement, "roulements"),
    "moteur": ("⚡ Moteur asynchrone", demo_moteur, "electrotech"),
    "verin": ("💧 Vérin hydraulique", demo_verin, "hydraulique"),
}


def page() -> None:
    st.title("🔬 Laboratoire de démonstrations")
    st.caption("Des simulateurs pour **voir** les notions du cours. Modifiez les paramètres et observez.")
    cle = st.selectbox("Choisissez une démonstration", list(DEMOS), format_func=lambda c: DEMOS[c][0],
                       key="demo_choix")
    titre, fonction, _ = DEMOS[cle]
    st.subheader(titre)
    fonction("lab_")
