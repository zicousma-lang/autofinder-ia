"""Construction des figures Plotly partagées par les cours, démonstrations et exercices."""
from __future__ import annotations

import numpy as np
import plotly.graph_objects as go
from plotly.subplots import make_subplots

from core import calculs as k

BLEU = "#2563eb"
ORANGE = "#ea580c"
VERT = "#16a34a"
ROUGE = "#dc2626"
JAUNE = "#ca8a04"
GRIS = "#64748b"
VIOLET = "#7c3aed"
COULEURS_ZONES = {"A": VERT, "B": "#65a30d", "C": JAUNE, "D": ROUGE}


def _style(fig: go.Figure, hauteur: int = 380, titre: str | None = None) -> go.Figure:
    fig.update_layout(
        height=hauteur,
        margin=dict(l=10, r=10, t=50 if titre else 20, b=10),
        title=titre,
        legend=dict(orientation="h", yanchor="bottom", y=1.02, xanchor="left", x=0),
        hovermode="x unified",
    )
    return fig


# --- Fiabilité --------------------------------------------------------------

def fig_baignoire(duree_vie: float = 100.0) -> go.Figure:
    t = np.linspace(0.5, duree_vie * 1.15, 400)
    lam = k.courbe_baignoire(t, duree_vie)
    fig = go.Figure(go.Scatter(x=t, y=lam, mode="lines", line=dict(color=BLEU, width=3),
                               name="λ(t)", hovertemplate="t=%{x:.0f}<br>λ=%{y:.3f}"))
    y_max = float(np.nanpercentile(lam, 97)) * 1.1
    zones = [(0, duree_vie * 0.15, "Jeunesse<br>β < 1", "rgba(37,99,235,0.08)"),
             (duree_vie * 0.15, duree_vie * 0.75, "Vie utile<br>β ≈ 1", "rgba(22,163,74,0.08)"),
             (duree_vie * 0.75, duree_vie * 1.15, "Usure<br>β > 1", "rgba(220,38,38,0.08)")]
    for x0, x1, nom, c in zones:
        fig.add_vrect(x0=x0, x1=x1, fillcolor=c, line_width=0, annotation_text=nom,
                      annotation_position="top")
    fig.update_yaxes(title="Taux de défaillance λ(t)", range=[0, y_max])
    fig.update_xaxes(title="Temps (âge de l'équipement)")
    return _style(fig, 360, "Courbe en baignoire")


def fig_weibull(beta: float, eta: float, gamma: float = 0.0) -> go.Figure:
    t_max = gamma + eta * 2.5
    t = np.linspace(0, t_max, 500)
    fig = make_subplots(rows=1, cols=3, subplot_titles=("Fiabilité R(t)", "Densité f(t)",
                                                        "Taux de défaillance λ(t)"))
    fig.add_trace(go.Scatter(x=t, y=k.weibull_R(t, beta, eta, gamma), name="R(t)",
                             line=dict(color=BLEU, width=3)), 1, 1)
    fig.add_trace(go.Scatter(x=t, y=k.weibull_F(t, beta, eta, gamma), name="F(t) = 1 − R(t)",
                             line=dict(color=ORANGE, dash="dash")), 1, 1)
    fig.add_trace(go.Scatter(x=t, y=k.weibull_f(t, beta, eta, gamma), name="f(t)",
                             line=dict(color=VIOLET, width=3), fill="tozeroy"), 1, 2)
    lam = k.weibull_lambda(t, beta, eta, gamma)
    lam_aff = np.where(lam > np.nanpercentile(lam[np.isfinite(lam)], 99) * 1.5, np.nan, lam)
    fig.add_trace(go.Scatter(x=t, y=lam_aff, name="λ(t)", line=dict(color=ROUGE, width=3)), 1, 3)
    m = k.weibull_mtbf(beta, eta, gamma)
    for c in (1, 2, 3):
        fig.add_vline(x=m, line_dash="dot", line_color=GRIS, row=1, col=c)
    fig.add_annotation(x=m, y=1, text=f"MTBF ≈ {m:.0f} h", showarrow=False, yshift=10,
                       row=1, col=1)
    fig.update_xaxes(title="Temps (h)")
    fig.update_layout(hovermode="x")
    return _style(fig, 360)


def fig_cout_preventif(beta: float, eta: float, cp: float, cc: float):
    T = np.linspace(eta * 0.05, eta * 2.5, 200)
    c = k.cout_remplacement_preventif(T, beta, eta, cp, cc)
    i = int(np.argmin(c))
    c_corr = cc / k.weibull_mtbf(beta, eta)
    fig = go.Figure()
    fig.add_trace(go.Scatter(x=T, y=c, name="Remplacement préventif à l'âge T",
                             line=dict(color=BLEU, width=3)))
    fig.add_hline(y=c_corr, line_dash="dash", line_color=ROUGE,
                  annotation_text="100 % correctif", annotation_position="bottom right")
    fig.add_trace(go.Scatter(x=[T[i]], y=[c[i]], mode="markers+text", text=[f"T* ≈ {T[i]:.0f} h"],
                             textposition="top center", marker=dict(size=12, color=VERT),
                             name="Optimum"))
    fig.update_xaxes(title="Périodicité de remplacement T (h)")
    fig.update_yaxes(title="Coût moyen (€/h)", range=[0, max(c_corr * 2.2, c[i] * 1.5)])
    return _style(fig, 380), T[i], c[i], c_corr


def fig_simulation(periodes, horizon: float) -> go.Figure:
    fig = go.Figure()
    for etat, couleur in (("Marche", VERT), ("Panne", ROUGE)):
        xs, bases = [], []
        for d, f, e in periodes:
            if e == etat:
                xs.append(f - d)
                bases.append(d)
        fig.add_trace(go.Bar(y=["Équipement"] * len(xs), x=xs, base=bases, orientation="h",
                             marker_color=couleur, name=etat,
                             hovertemplate=f"{etat}<br>début %{{base:.0f}} h<br>durée %{{x:.1f}} h<extra></extra>"))
    fig.update_layout(barmode="overlay", hovermode="closest")
    fig.update_xaxes(title="Temps (h)", range=[0, horizon])
    return _style(fig, 200)


def fig_convergence(periodes, horizon: float, d_theorique: float) -> go.Figure:
    t = np.linspace(horizon / 200, horizon, 200)
    dispo = []
    for ti in t:
        marche = sum(max(0.0, min(f, ti) - d) for d, f, e in periodes if e == "Marche" and d < ti)
        dispo.append(marche / ti)
    fig = go.Figure(go.Scatter(x=t, y=np.array(dispo) * 100, name="Disponibilité observée",
                               line=dict(color=BLEU, width=3)))
    fig.add_hline(y=d_theorique * 100, line_dash="dash", line_color=ORANGE,
                  annotation_text=f"Théorique {d_theorique:.1%}")
    fig.update_yaxes(title="Disponibilité (%)")
    fig.update_xaxes(title="Temps d'observation (h)")
    return _style(fig, 300)


# --- TRS --------------------------------------------------------------------

def fig_trs_cascade(r: k.ResultatTRS) -> go.Figure:
    pertes_dispo = r.temps_requis - r.temps_fonctionnement
    pertes_perf = r.temps_fonctionnement - r.temps_net
    pertes_qual = r.temps_net - r.temps_utile
    fig = go.Figure(go.Waterfall(
        x=["Temps requis", "Arrêts<br>(disponibilité)", "Écarts de cadence<br>(performance)",
           "Non-qualité<br>(qualité)", "Temps utile"],
        measure=["absolute", "relative", "relative", "relative", "total"],
        y=[r.temps_requis, -pertes_dispo, -pertes_perf, -pertes_qual, 0],
        text=[f"{r.temps_requis:.0f}", f"−{pertes_dispo:.0f}", f"−{pertes_perf:.0f}",
              f"−{pertes_qual:.0f}", f"{r.temps_utile:.0f}"],
        textposition="outside",
        decreasing=dict(marker_color=ROUGE), totals=dict(marker_color=VERT),
        increasing=dict(marker_color=BLEU), connector=dict(line=dict(color=GRIS, dash="dot")),
    ))
    fig.update_yaxes(title="Minutes", range=[0, r.temps_requis * 1.15])
    fig.update_layout(hovermode="closest", showlegend=False)
    return _style(fig, 380, "Décomposition des temps (minutes)")


def fig_jauge(valeur: float, titre: str, seuils=(0.6, 0.85), suffixe="%") -> go.Figure:
    fig = go.Figure(go.Indicator(
        mode="gauge+number", value=valeur * 100, number=dict(suffix=suffixe, valueformat=".1f"),
        title=dict(text=titre),
        gauge=dict(axis=dict(range=[0, 100]), bar=dict(color=BLEU),
                   steps=[dict(range=[0, seuils[0] * 100], color="rgba(220,38,38,0.25)"),
                          dict(range=[seuils[0] * 100, seuils[1] * 100], color="rgba(202,138,4,0.25)"),
                          dict(range=[seuils[1] * 100, 100], color="rgba(22,163,74,0.25)")]),
    ))
    fig.update_layout(height=250, margin=dict(l=35, r=35, t=60, b=10))
    return fig


# --- Pareto / AMDEC ---------------------------------------------------------

def fig_pareto(lignes) -> go.Figure:
    couleurs = {"A": ROUGE, "B": JAUNE, "C": VERT}
    fig = make_subplots(specs=[[{"secondary_y": True}]])
    fig.add_trace(go.Bar(x=[l["cause"] for l in lignes], y=[l["valeur"] for l in lignes],
                         marker_color=[couleurs[l["classe"]] for l in lignes], name="Valeur",
                         text=[l["classe"] for l in lignes], textposition="inside"),
                  secondary_y=False)
    fig.add_trace(go.Scatter(x=[l["cause"] for l in lignes], y=[l["cumul"] * 100 for l in lignes],
                             mode="lines+markers", name="% cumulé", line=dict(color=BLEU, width=3)),
                  secondary_y=True)
    fig.add_hline(y=80, line_dash="dash", line_color=GRIS, secondary_y=True,
                  annotation_text="80 %")
    fig.update_yaxes(title="Valeur", secondary_y=False)
    fig.update_yaxes(title="% cumulé", range=[0, 105], secondary_y=True)
    fig.update_layout(hovermode="x unified")
    return _style(fig, 400, "Diagramme de Pareto — classes A (rouge), B (jaune), C (vert)")


def fig_matrice_criticite(modes, seuil: int = 12) -> go.Figure:
    """Matrice Fréquence × Gravité ; la couleur de fond = F×G×D avec D = 2 (référence)."""
    n = 4
    z = np.array([[f * g for f in range(1, n + 1)] for g in range(1, n + 1)])
    fig = go.Figure(go.Heatmap(z=z, x=[f"F{i}" for i in range(1, n + 1)],
                               y=[f"G{i}" for i in range(1, n + 1)],
                               colorscale=[[0, "rgba(22,163,74,0.35)"], [0.5, "rgba(202,138,4,0.35)"],
                                           [1, "rgba(220,38,38,0.45)"]],
                               showscale=False, hoverinfo="skip"))
    for m in modes:
        fig.add_trace(go.Scatter(x=[f"F{int(m['F'])}"], y=[f"G{int(m['G'])}"], mode="markers+text",
                                 marker=dict(size=14 + int(m["C"]) // 3, color=BLEU,
                                             line=dict(color="white", width=2)),
                                 text=[m["Mode"][:18]], textposition="top center",
                                 name=m["Mode"], hovertemplate=f"{m['Mode']}<br>C = {m['C']}<extra></extra>"))
    fig.update_layout(showlegend=False, hovermode="closest")
    fig.update_xaxes(title="Fréquence")
    fig.update_yaxes(title="Gravité")
    return _style(fig, 420, "Matrice de criticité (taille de la bulle ∝ C)")


# --- Vibrations -------------------------------------------------------------

def fig_signal_vibratoire(t, s, fs, fr, roul, f_max: float = 1000.0, defauts_marques=True,
                          montrer_enveloppe=False):
    f, amp = k.spectre(s, fs)
    lignes = 3 if montrer_enveloppe else 2
    fig = make_subplots(rows=lignes, cols=1, vertical_spacing=0.12 if lignes == 3 else 0.16)
    n_aff = min(len(t), int(fs * max(4 / fr, 0.1)))
    fig.add_trace(go.Scatter(x=t[:n_aff] * 1000, y=s[:n_aff], line=dict(color=BLEU, width=1.5),
                             name="v(t)"), 1, 1)
    masque = f <= f_max
    fig.add_trace(go.Scatter(x=f[masque], y=amp[masque], line=dict(color=ORANGE, width=1.5),
                             name="Spectre", fill="tozeroy"), 2, 1)
    if defauts_marques:
        for mult, nom in ((1, "1×"), (2, "2×"), (3, "3×")):
            if mult * fr <= f_max:
                fig.add_vline(x=mult * fr, line_dash="dot", line_color=GRIS, row=2, col=1)
                fig.add_annotation(x=mult * fr, y=1, yref="y2 domain", text=nom, showarrow=False,
                                   xanchor="left", yanchor="top", font=dict(size=11, color=GRIS), row=2, col=1)
    if montrer_enveloppe:
        # filtrage passe-bande 1–4 kHz dans le domaine fréquentiel puis enveloppe
        X = np.fft.rfft(s)
        ff = np.fft.rfftfreq(len(s), 1 / fs)
        X[(ff < 1000) | (ff > 4000)] = 0
        filtre = np.fft.irfft(X, n=len(s))
        env = k.enveloppe(filtre)
        env -= env.mean()
        fe, ae = k.spectre(env, fs)
        m2 = fe <= 400
        fig.add_trace(go.Scatter(x=fe[m2], y=ae[m2], line=dict(color=VIOLET, width=1.5),
                                 name="Enveloppe", fill="tozeroy"), 3, 1)
        for mult in (1, 2, 3, 4):
            if mult * roul.bpfo <= 400:
                fig.add_vline(x=mult * roul.bpfo, line_dash="dot", line_color=ROUGE, row=3, col=1)
                fig.add_annotation(x=mult * roul.bpfo, y=1, yref="y3 domain", showarrow=False,
                                   text="BPFO" if mult == 1 else f"{mult}×BPFO", xanchor="left",
                                   yanchor="top", font=dict(size=11, color=ROUGE), row=3, col=1)
        fig.update_xaxes(title="Fréquence (Hz) — spectre d'enveloppe (démodulation 1–4 kHz)", row=3, col=1)
        fig.update_yaxes(title="Enveloppe", row=3, col=1)
    fig.update_xaxes(title="Temps (ms) — signal temporel", row=1, col=1)
    fig.update_xaxes(title="Fréquence (Hz) — spectre FFT", row=2, col=1)
    fig.update_yaxes(title="Vitesse (mm/s)", row=1, col=1)
    fig.update_yaxes(title="Amplitude crête (mm/s)", row=2, col=1)
    fig.update_layout(showlegend=False, hovermode="x")
    return _style(fig, 330 * lignes)


def fig_zones_iso(v_rms: float, groupe: str, support: str) -> go.Figure:
    ab, bc, cd = k.ISO_10816_3[(groupe, support)]
    v_max = max(cd * 1.6, v_rms * 1.15)
    fig = go.Figure()
    bornes = [(0, ab, "A"), (ab, bc, "B"), (bc, cd, "C"), (cd, v_max, "D")]
    for x0, x1, z in bornes:
        fig.add_trace(go.Bar(x=[x1 - x0], y=["ISO 10816-3"], base=[x0], orientation="h",
                             marker_color=COULEURS_ZONES[z], name=f"Zone {z}", text=[z],
                             textposition="inside", opacity=0.8, hoverinfo="skip"))
    fig.add_vline(x=v_rms, line_color="black", line_width=4,
                  annotation_text=f"Mesure : {v_rms:.2f} mm/s", annotation_position="top")
    fig.update_layout(barmode="overlay", showlegend=False, hovermode=False)
    fig.update_xaxes(title="Vitesse efficace (mm/s RMS)", range=[0, v_max])
    fig.update_yaxes(visible=False)
    return _style(fig, 170)


# --- Roulements, moteur, vérin ---------------------------------------------

def fig_duree_vie_roulement(C: float, P: float, n: float) -> go.Figure:
    ratios = np.linspace(1, 12, 200)
    fig = go.Figure()
    for typ, coul in (("billes", BLEU), ("rouleaux", ORANGE)):
        vie = [k.duree_vie_L10h(r, 1, n, typ) for r in ratios]
        fig.add_trace(go.Scatter(x=ratios, y=vie, name=f"Roulement à {typ}", line=dict(color=coul, width=3)))
    fig.add_vline(x=C / P, line_dash="dot", line_color=GRIS, annotation_text=f"C/P = {C / P:.1f}")
    fig.update_yaxes(type="log", title="L10h (heures, échelle log)")
    fig.update_xaxes(title="Rapport C/P")
    return _style(fig, 360, f"Durée de vie nominale à {n:.0f} tr/min")


def fig_couple_vitesse(ns: float, n_nominal: float, c_nominal: float, ratio_cmax: float = 2.5) -> go.Figure:
    g_n = k.glissement(ns, n_nominal)
    c_max = ratio_cmax * c_nominal
    # g_critique tel que Kloss(g_n) = C_nominal
    a = c_max / c_nominal
    g_c = g_n * (a + np.sqrt(max(a ** 2 - 1, 0)))
    g = np.linspace(1e-4, 1, 400)
    c = k.couple_kloss(g, c_max, g_c)
    n = ns * (1 - g)
    fig = go.Figure(go.Scatter(x=n, y=c, line=dict(color=BLEU, width=3), name="Couple moteur"))
    fig.add_trace(go.Scatter(x=[n_nominal], y=[c_nominal], mode="markers+text",
                             text=["Point nominal"], textposition="bottom left",
                             marker=dict(size=12, color=ORANGE), name="Nominal"))
    fig.add_trace(go.Scatter(x=[ns * (1 - g_c)], y=[c_max], mode="markers+text",
                             text=["Couple maximal"], textposition="top center",
                             marker=dict(size=10, color=ROUGE), name="Cmax"))
    fig.add_vline(x=ns, line_dash="dot", line_color=GRIS, annotation_text=f"ns = {ns:.0f} tr/min")
    fig.update_xaxes(title="Vitesse (tr/min)")
    fig.update_yaxes(title="Couple (N·m)")
    fig.update_layout(showlegend=False)
    return _style(fig, 360, "Caractéristique couple–vitesse (modèle de Kloss)")


def fig_verin(D: float, d: float, course: float, position: float) -> go.Figure:
    """Schéma simplifié d'un vérin double effet (vue en coupe)."""
    L = course + 40
    fig = go.Figure()
    r = D / 2
    # corps
    fig.add_shape(type="rect", x0=0, x1=L, y0=-r - 6, y1=r + 6, line=dict(color=GRIS, width=3),
                  fillcolor="rgba(100,116,139,0.10)")
    x_p = 10 + position
    # chambre arrière (fond) sous pression en sortie
    fig.add_shape(type="rect", x0=3, x1=x_p, y0=-r, y1=r, line_width=0, fillcolor="rgba(37,99,235,0.35)")
    fig.add_shape(type="rect", x0=x_p + 12, x1=L - 3, y0=-r, y1=r, line_width=0,
                  fillcolor="rgba(234,88,12,0.20)")
    # piston
    fig.add_shape(type="rect", x0=x_p, x1=x_p + 12, y0=-r, y1=r, fillcolor=GRIS, line_width=0)
    # tige
    fig.add_shape(type="rect", x0=x_p + 12, x1=x_p + 12 + L, y0=-d / 2, y1=d / 2,
                  fillcolor="#94a3b8", line_width=0)
    fig.add_annotation(x=x_p / 2, y=0, text="Chambre<br>côté fond", showarrow=False)
    fig.add_annotation(x=(x_p + 12 + L) / 2, y=r * 0.65, text="Chambre côté tige", showarrow=False)
    fig.add_annotation(x=x_p + 12 + L, y=d / 2 + 4, text="Tige →", showarrow=False, xanchor="right")
    fig.update_xaxes(visible=False, range=[-5, 2 * L + 20])
    fig.update_yaxes(visible=False, range=[-r - 15, r + 15], scaleanchor="x")
    fig.update_layout(hovermode=False, height=220, margin=dict(l=0, r=0, t=10, b=0))
    return fig
