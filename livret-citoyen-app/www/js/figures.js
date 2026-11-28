/* Schémas et dessins pédagogiques (SVG) associés aux leçons */
(function () {
  var B = "#000091", R = "#e1000f", G = "#0a8a6a", O = "#c2410c", V = "#6a4cff", P = "#be185d", GR = "#64748b";
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }
  function svg(w, h, inner) {
    return '<svg class="fig" viewBox="0 0 ' + w + " " + h + '" xmlns="http://www.w3.org/2000/svg" role="img">' + inner + "</svg>";
  }
  function txt(x, y, s, size, color, weight, anchor) {
    return '<text x="' + x + '" y="' + y + '" font-size="' + (size || 13) + '" fill="' + (color || "currentColor") + '" font-weight="' + (weight || 400) + '" text-anchor="' + (anchor || "middle") + '">' + esc(s) + "</text>";
  }
  function lines(x, y, arr, size, color, weight, lh) {
    var o = ""; lh = lh || (size || 13) * 1.25;
    arr.forEach(function (s, i) { o += txt(x, y + i * lh, s, size, color, weight); });
    return o;
  }
  function card(x, y, w, h, color, title, sub) {
    var o = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="' + color + '" fill-opacity=".12" stroke="' + color + '" stroke-width="2"/>';
    o += txt(x + w / 2, y + (sub ? 24 : h / 2 + 5), title, 14, color, 700);
    if (sub) o += lines(x + w / 2, y + 44, [].concat(sub), 11.5, "currentColor", 400, 15);
    return o;
  }
  function arrow(x1, y1, x2, y2, color) {
    color = color || GR;
    var a = Math.atan2(y2 - y1, x2 - x1), s = 7;
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + color + '" stroke-width="2"/>' +
      '<polygon points="' + x2 + "," + y2 + " " + (x2 - s * Math.cos(a - 0.45)) + "," + (y2 - s * Math.sin(a - 0.45)) + " " + (x2 - s * Math.cos(a + 0.45)) + "," + (y2 - s * Math.sin(a + 0.45)) + '" fill="' + color + '"/>';
  }
  /* Frise chronologique verticale générique */
  function timeline(items, color) {
    color = color || B;
    var h = 30 + items.length * 46, o = '<line x1="70" y1="15" x2="70" y2="' + (h - 15) + '" stroke="' + color + '" stroke-width="3" stroke-opacity=".35"/>';
    items.forEach(function (it, i) {
      var y = 34 + i * 46;
      o += '<circle cx="70" cy="' + (y - 4) + '" r="7" fill="' + (it[2] || color) + '"/>';
      o += txt(58, y, it[0], 13, it[2] || color, 700, "end");
      o += txt(86, y, it[1], 13, "currentColor", 600, "start");
      if (it[3]) o += txt(86, y + 16, it[3], 11, GR, 400, "start");
    });
    return svg(360, h, o);
  }
  /* Grille de cartes */
  function grid(items, cols, cw, ch) {
    cols = cols || 2; cw = cw || 165; ch = ch || 74;
    var rows = Math.ceil(items.length / cols), o = "";
    items.forEach(function (it, i) {
      var c = i % cols, r = Math.floor(i / cols);
      o += card(10 + c * (cw + 10), 10 + r * (ch + 10), cw, ch, it[2] || B, it[0], it[1]);
    });
    return svg(cols * (cw + 10) + 10, rows * (ch + 10) + 10, o);
  }
  /* Barres horizontales */
  function hbars(items, unit, color) {
    var max = Math.max.apply(null, items.map(function (x) { return x[1]; })), o = "";
    items.forEach(function (it, i) {
      var y = 12 + i * 34, w = Math.max(8, 190 * it[1] / max);
      o += txt(8, y + 15, it[0], 12, "currentColor", 600, "start");
      o += '<rect x="130" y="' + y + '" width="' + w + '" height="20" rx="6" fill="' + (it[2] || color || B) + '"/>';
      o += txt(136 + w, y + 15, it[1] + (unit || ""), 12, "currentColor", 700, "start");
    });
    return svg(380, 20 + items.length * 34, o);
  }
  function donut(pct, label, color) {
    var r = 50, c = 2 * Math.PI * r, d = c * pct / 100;
    return svg(360, 140, '<circle cx="80" cy="70" r="' + r + '" fill="none" stroke="currentColor" stroke-opacity=".12" stroke-width="18"/>' +
      '<circle cx="80" cy="70" r="' + r + '" fill="none" stroke="' + (color || B) + '" stroke-width="18" stroke-dasharray="' + d + " " + c + '" transform="rotate(-90 80 70)" stroke-linecap="round"/>' +
      txt(80, 77, pct + " %", 20, color || B, 800) + lines(250, 60, [].concat(label), 13, "currentColor", 600, 18));
  }
  function flag(x, y, w) {
    var h = w * 2 / 3, t = w / 3;
    return '<rect x="' + x + '" y="' + y + '" width="' + t + '" height="' + h + '" fill="' + B + '"/><rect x="' + (x + t) + '" y="' + y + '" width="' + t + '" height="' + h + '" fill="#fff" stroke="#ddd"/><rect x="' + (x + 2 * t) + '" y="' + y + '" width="' + t + '" height="' + h + '" fill="' + R + '"/>';
  }
  function yesno(rows) {
    var o = txt(255, 22, "Signe religieux ?", 12, GR, 700);
    rows.forEach(function (r, i) {
      var y = 36 + i * 46;
      o += '<rect x="6" y="' + y + '" width="348" height="40" rx="10" fill="' + (r[1] ? G : R) + '" fill-opacity=".1"/>';
      o += txt(16, y + 17, r[0], 13, "currentColor", 700, "start");
      if (r[3]) o += txt(16, y + 33, r[3], 10.5, GR, 400, "start");
      o += txt(300, y + 26, r[1] ? "✅ " + r[2] : "❌ " + r[2], 13, r[1] ? G : R, 700);
    });
    return svg(360, 40 + rows.length * 46, o);
  }

  var F = {
    parcours: function () {
      return svg(360, 120, card(5, 25, 100, 70, B, "1. Dossier", ["Langue B2"]) + arrow(107, 60, 125, 60) +
        card(128, 25, 100, 70, V, "2. Examen", ["civique"]) + arrow(230, 60, 248, 60) +
        card(251, 25, 104, 70, G, "3. Entretien", ["préfecture /", "consulat"]));
    },
    devise: function () {
      return svg(360, 150, flag(30, 15, 300) + lines(80, 85, ["LIBERTÉ"], 15, "#fff", 800) + lines(180, 85, ["ÉGALITÉ"], 15, B, 800) + lines(280, 85, ["FRATERNITÉ"], 14, "#fff", 800) +
        txt(180, 15 + 200 / 3 * 2 - 120 + 140, "Inscrite au fronton des mairies et préfectures", 12, GR, 600));
    },
    liberte: function () {
      return svg(360, 150, '<circle cx="90" cy="75" r="55" fill="' + B + '" fill-opacity=".12"/><circle cx="185" cy="75" r="55" fill="' + R + '" fill-opacity=".12"/>' +
        lines(75, 62, ["MA", "liberté"], 14, B, 700, 18) + lines(200, 62, ["La liberté", "des autres"], 14, R, 700, 18) +
        txt(180, 145, "Art. 4 DDHC : tout ce qui ne nuit pas à autrui", 12, "currentColor", 600) + txt(310, 80, "⚖️", 40));
    },
    egalite: function () {
      return svg(360, 150, '<line x1="60" y1="60" x2="300" y2="60" stroke="' + B + '" stroke-width="5"/><polygon points="170,60 190,60 180,130" fill="' + B + '"/>' +
        '<circle cx="80" cy="40" r="16" fill="' + O + '"/><circle cx="120" cy="40" r="16" fill="' + G + '"/><circle cx="240" cy="40" r="16" fill="' + P + '"/><circle cx="280" cy="40" r="16" fill="' + V + '"/>' +
        txt(180, 148, "Mêmes droits : sexe, origine, religion, opinion…", 12, "currentColor", 600));
    },
    fraternite: function () {
      return grid([["Collective", ["Sécurité sociale", "Impôts → services"], B], ["Intergénération.", ["Cotisations →", "retraites"], G], ["Défense", ["de la Nation"], R], ["Engagement", ["associations,", "collectes"], O]], 2);
    },
    symboles: function () {
      return grid([["🎆 14 juillet", ["Fête nationale", "depuis 1880"], R], ["🎵 Marseillaise", ["Rouget de Lisle", "1792"], B], ["👩 Marianne", ["Bonnet phrygien", "= liberté"], R], ["🇫🇷 Drapeau", ["Bleu blanc rouge", "officiel 1794"], B], ["🗣️ Français", ["Langue", "officielle"], G], ["🐓 Coq", ["Fierté, courage,", "vigilance"], O]], 2);
    },
    marseillaise: function () {
      return svg(360, 120, flag(20, 20, 90) + lines(230, 40, ["La Marseillaise", "Rouget de Lisle – 1792", "7 couplets + refrain"], 14, B, 700, 22) + txt(180, 110, "« Aux armes, citoyens, formez vos bataillons ! »", 12, R, 600));
    },
    principes: function () {
      return grid([["Indivisible", ["mêmes lois partout"], B], ["Laïque", ["liberté de conscience"], G], ["Démocratique", ["pouvoir au peuple"], V], ["Sociale", ["égalité des chances"], R]], 2);
    },
    indivisible: function () {
      return svg(360, 130, '<circle cx="180" cy="62" r="50" fill="' + B + '" fill-opacity=".14" stroke="' + B + '" stroke-width="2"/>' + txt(180, 58, "Une seule", 14, B, 800) + txt(180, 76, "République", 14, B, 800) +
        txt(55, 50, "Métropole", 13, "currentColor", 700) + txt(305, 50, "Outre-mer", 13, "currentColor", 700) + arrow(90, 56, 128, 62) + arrow(270, 56, 232, 62) + txt(180, 128, "Mêmes lois · mêmes droits · une langue : le français", 12, GR, 600));
    },
    laicite: function () {
      return timeline([["1905", "Séparation Églises / État", B], ["9 déc.", "Journée de la laïcité", G], ["2004", "Pas de signes ostensibles à l'école", O], ["2010", "Visage dissimulé interdit (espace public)", R]]);
    },
    neutralite: function () {
      return svg(360, 140, card(10, 15, 150, 110, B, "État neutre", ["ne finance pas", "la construction", "ni le personnel", "religieux"]) + card(200, 15, 150, 110, G, "Exceptions", ["Alsace-Moselle", "restauration d'un", "monument classé"]));
    },
    proselytisme: function () {
      return yesno([["Tracts dans la rue", true, "OK", "sans trouble à l'ordre public"], ["Convaincre sans pression", true, "OK"], ["Violence, menace, pression", false, "Interdit"], ["Dans un service public", false, "Interdit"]]).replace("Signe religieux ?", "Prosélytisme ?");
    },
    blaspheme: function () {
      return svg(360, 200, card(10, 10, 160, 180, G, "AUTORISÉ", ["Blasphème", "Critiquer une religion", "Caricature", "Se moquer d'une", "religion"]) +
        card(190, 10, 160, 180, R, "INTERDIT", ["Diffamation, injures", "Incitation à la haine", "Incitation à discriminer", "Apologie du terrorisme", "Négationnisme"]));
    },
    espaces: function () {
      return yesno([["Rue, parc, transports", true, "Oui", "sauf visage dissimulé (2010)"], ["Usager d'un service public", true, "Oui", "sans exiger d'adaptation"], ["Agent public au travail", false, "Non", "neutralité de l'État"], ["Salarié du privé", true, "Oui*", "*limites : règlement intérieur"], ["Élève école publique", false, "Ostensible non", "signes discrets OK (2004)"]]);
    },
    suffrage: function () {
      return svg(360, 160, card(10, 10, 160, 140, B, "Direct", ["Citoyens", "↓", "élisent", "Président, députés,", "maires, conseillers"]) + card(190, 10, 160, 140, V, "Indirect", ["Citoyens → élus", "↓", "les élus élisent", "les sénateurs"]));
    },
    sociale: function () {
      return grid([["🎓 Éducation", ["école gratuite"], B], ["🏠 Logement", ["logement social"], G], ["💼 Emploi", ["RSA, retour", "à l'emploi"], O], ["🏥 Santé", ["Sécurité sociale"], R]], 2);
    },
    pouvoirs: function () {
      return svg(360, 190, '<polygon points="180,8 345,55 15,55" fill="' + B + '" fill-opacity=".15" stroke="' + B + '" stroke-width="2"/>' + txt(180, 44, "CONSTITUTION 1958", 13, B, 800) +
        card(15, 65, 104, 105, V, "Législatif", ["vote les lois", "députés", "sénateurs"]) + card(128, 65, 104, 105, R, "Exécutif", ["applique", "les lois", "gouvernement"]) + card(241, 65, 104, 105, G, "Judiciaire", ["rend la", "justice", "juges"]) +
        '<rect x="15" y="175" width="330" height="8" fill="' + GR + '" fill-opacity=".4"/>');
    },
    institutions: function () {
      return grid([["Président", ["5 ans, 1 renouvel.", "chef État/armées"], R], ["Premier ministre", ["dirige le", "Gouvernement"], O], ["Assemblée nat.", ["577 députés", "5 ans, direct"], B], ["Sénat", ["348 sénateurs", "6 ans, indirect"], V], ["Juges", ["rendent la", "justice"], G], ["Cons. constit.", ["lois conformes", "à la Constitution"], GR]], 2);
    },
    vote: function () {
      return svg(360, 120, card(5, 20, 80, 70, B, "🪪", ["Pièce", "d'identité"]) + arrow(86, 55, 96, 55) + card(97, 20, 80, 70, V, "🚪", ["Isoloir", "(seul)"]) + arrow(178, 55, 188, 55) +
        card(189, 20, 80, 70, O, "✉️", ["Bulletin +", "enveloppe"]) + arrow(270, 55, 280, 55) + card(281, 20, 74, 70, G, "🗳️", ["Urne", "« A voté »"]) + txt(180, 112, "Vote personnel et secret · 18 ans · inscrit sur les listes", 11.5, GR, 600));
    },
    elections: function () {
      var o = card(80, 5, 200, 44, B, "CITOYENS (18 ans +)");
      o += arrow(110, 50, 60, 88) + arrow(180, 50, 180, 88) + arrow(250, 50, 300, 88);
      o += card(5, 90, 112, 120, GR, "Locales", ["Régions : 6 ans", "Départements :", "6 ans", "Communes : 6 ans"]);
      o += card(124, 90, 112, 120, B, "PARLEMENT", ["vote les lois", "Assemblée nat.", "+ Sénat"]);
      o += card(243, 90, 112, 62, R, "PRÉSIDENT", ["élu pour 5 ans"]);
      o += arrow(117, 195, 123, 195) + txt(60, 226, "→ élisent les sénateurs", 10.5, GR, 600);
      o += arrow(299, 153, 299, 178) + txt(327, 170, "nomme", 9.5, GR, 600);
      o += card(243, 180, 112, 70, O, "GOUVERNT", ["conduit la", "politique"]);
      o += arrow(236, 215, 242, 215) + txt(180, 226, "contrôle →", 10.5, GR, 600);
      return svg(360, 258, o);
    },
    territoires: function () {
      return svg(360, 190, '<rect x="10" y="10" width="340" height="170" rx="14" fill="' + B + '" fill-opacity=".08" stroke="' + B + '"/>' + txt(180, 30, "18 RÉGIONS (13 + 5 outre-mer)", 13, B, 800) +
        '<rect x="35" y="42" width="290" height="125" rx="12" fill="' + V + '" fill-opacity=".1" stroke="' + V + '"/>' + txt(180, 62, "101 DÉPARTEMENTS (96 + 5)", 13, V, 800) +
        '<rect x="60" y="74" width="240" height="80" rx="10" fill="' + G + '" fill-opacity=".12" stroke="' + G + '"/>' + txt(180, 100, "34 875 COMMUNES", 14, G, 800) + txt(180, 122, "maire + conseil municipal", 12) + txt(180, 140, "État représenté par les préfets", 11, GR));
    },
    commune: function () {
      return grid([["🏫 Écoles", ["maternelles et", "élémentaires"], G], ["📜 État civil", ["naissances,", "mariages, décès"], B], ["⚽ Sport, culture", ["activités"], O], ["🛣️ Routes", ["communales"], GR]], 2);
    },
    niveaux: function () {
      return grid([["Commune", ["écoles primaires", "état civil"], G], ["Département", ["collèges, action", "sociale, enfance"], V], ["Région", ["lycées, transports", "économie, formation"], B]], 3, 108, 80);
    },
    outremer: function () {
      return grid([["5 DROM", ["Guadeloupe 971", "Martinique 972", "Guyane 973", "Réunion 974", "Mayotte 976"], B], ["7 COM", ["Nouvelle-Calédonie", "Polynésie, St-Martin", "St-Barthélemy", "St-Pierre-et-Miq.", "TAAF, Wallis-et-F."], O]], 2, 165, 130);
    },
    ue: function () {
      var o = "", i; for (i = 0; i < 12; i++) { var a = i * Math.PI / 6; o += txt(80 + 45 * Math.cos(a), 78 + 45 * Math.sin(a), "★", 16, "#ffd700"); }
      return svg(360, 160, '<rect x="10" y="15" width="140" height="125" rx="10" fill="#003399"/>' + o + lines(255, 35, ["27 États membres", "Devise : Unie dans", "la diversité", "Hymne : Ode à la joie", "Euro depuis 2002", "Fête : 9 mai"], 12.5, "currentColor", 600, 20));
    },
    frise_ue: function () {
      return timeline([["1950", "Déclaration Schuman (9 mai)", GR], ["1951", "CECA"], ["1957", "Traité de Rome – CEE (6 pays)"], ["1958", "Commission européenne (Bruxelles)"], ["1992", "Maastricht : Union européenne", R], ["2002", "Euro en circulation"], ["2013", "Croatie : 28 membres"], ["2020", "Brexit : 27 membres", O]]);
    },
    sources_droits: function () {
      return timeline([["1789", "Déclaration des droits (DDHC)"], ["1804", "Code civil (Napoléon)", GR], ["1946", "Préambule de la Constitution"], ["1958", "Constitution de la Ve République", R], ["2004", "Charte de l'environnement", G], ["CEDH", "Convention européenne des droits de l'homme", V]]);
    },
    libertes: function () {
      return grid([["Choix", ["mode de vie,", "projets"], B], ["Pensée", ["conscience,", "religion (totale)"], G], ["Expression", ["limites : haine,", "diffamation"], O], ["Circulation", ["France, UE,", "Schengen"], V]], 2);
    },
    dignite: function () {
      return yesno([["Contraception (même mineurs)", true, "Droit"], ["IVG (Constitution 2024)", true, "Droit"], ["PMA toutes les femmes (2021)", true, "Droit"], ["Refuser un traitement", true, "Droit"], ["GPA", false, "Délit"], ["Excision, mutilation", false, "Interdit"]]).replace("Signe religieux ?", "");
    },
    justice: function () {
      return grid([["Garde à vue", ["silence, avocat,", "prévenir un proche"], B], ["Présomption", ["d'innocence"], G], ["Aide juridict.", ["avocat payé", "par l'État"], O], ["Défenseur droits", ["créé en 2011"], V]], 2);
    },
    droits_pol: function () {
      return grid([["🗳️ Vote", ["et candidature"], B], ["👥 Réunion", ["pacifique"], G], ["📣 Manifester", ["déclaration", "préalable"], R], ["🤝 Association", ["loi 1901"], O]], 2);
    },
    infractions: function () {
      return svg(360, 220, '<polygon points="180,10 250,75 110,75" fill="' + R + '"/>' + txt(180, 60, "CRIMES", 12, "#fff", 800) +
        '<polygon points="110,80 250,80 300,140 60,140" fill="' + O + '"/>' + txt(180, 115, "DÉLITS", 13, "#fff", 800) +
        '<polygon points="60,145 300,145 350,205 10,205" fill="#f59e0b"/>' + txt(180, 180, "CONTRAVENTIONS", 13, "#fff", 800) +
        txt(282, 40, "Cour d'assises", 11, R, 700, "start") + txt(282, 54, "jusqu'à perpétuité", 10.5, GR, 400, "start") +
        txt(305, 100, "Trib. correct.", 11, O, 700, "start") + txt(305, 114, "≤10 ans, ≥3 750 €", 10, GR, 400, "start") + txt(180, 197, "Tribunal de police · amende, pas de prison", 10.5, "#fff", 600));
    },
    impots: function () {
      return svg(360, 120, card(10, 15, 120, 85, B, "Impôts &", ["cotisations", "(art. 13 DDHC)"]) + arrow(135, 57, 200, 57, G) + txt(168, 48, "financent", 11, G, 700) +
        card(205, 15, 145, 85, G, "Services publics", ["école, santé,", "sécurité, transports"]));
    },
    defense: function () {
      return timeline([["1997", "Fin du service militaire obligatoire"], ["16 ans", "Recensement en mairie", O], ["JDC", "Journée Défense et Citoyenneté", G], ["2026", "Service militaire volontaire 8 mois (18-25 ans)", R]]);
    },
    entraide: function () {
      return grid([["🎓 École", ["obligatoire", "3 à 16 ans"], B], ["👨‍👩‍👧 Parents", ["transmettent", "les valeurs"], G], ["🚑 Secours", ["non-assistance", "= délit"], R], ["🤝 Entraide", ["vie associative"], O]], 2);
    },
    frise_histoire: function () {
      return timeline([["476", "Moyen-Âge"], ["1492", "Ancien Régime"], ["1789", "Révolution (DDHC)", R], ["1792", "Ire République"], ["1804", "Premier Empire (Code civil)", O], ["1814", "Restauration", GR], ["1830", "Monarchie de Juillet", GR], ["1848", "IIe République", B], ["1852", "Second Empire", O], ["1870", "IIIe République", B], ["1940", "Régime de Vichy", "#334155"], ["1944", "GPRF (Sécurité sociale)", G], ["1946", "IVe République", B], ["1958", "Ve République", R]]);
    },
    ancien_regime: function () {
      return timeline([["466-511", "Clovis unifie les Francs"], ["1412-1431", "Jeanne d'Arc (guerre de Cent Ans)"], ["1598", "Édit de Nantes – Henri IV", G], ["XVIIe", "Molière (L'Avare)", O], ["1643-1715", "Louis XIV – Versailles", R], ["XVIIIe", "Lumières : Voltaire, Rousseau…", V]]);
    },
    revolution: function () {
      return timeline([["14/7/1789", "Prise de la Bastille", R], ["1789", "DDHC (La Fayette)"], ["1791", "Monarchie constitutionnelle"], ["10/8/1792", "Louis XVI renversé"], ["1792", "Ire République – la Terreur", O], ["1793", "Louis XVI guillotiné"], ["1799", "Bonaparte prend le pouvoir", GR]]);
    },
    empire: function () {
      return timeline([["1802", "Rétablissement de l'esclavage", R], ["1804", "Napoléon empereur, Code civil"], ["1815", "Waterloo – abdication", O], ["1815", "Restauration : Louis XVIII"], ["1824", "Charles X"], ["1830", "Monarchie de Juillet – Louis-Philippe", G], ["1848", "Révolution", R]]);
    },
    esclavage: function () {
      return timeline([["XVIIe", "Traite : 1,2 million d'Africains déportés", R], ["1848", "Abolition – Victor Schoelcher", G], ["2001", "Loi Taubira : crime contre l'humanité", B], ["10 mai", "Journée des mémoires de la traite", V]]);
    },
    guerres: function () {
      return timeline([["1881-82", "École gratuite, laïque, obligatoire (Ferry)", B], ["1901", "Liberté d'association"], ["1905", "Séparation Églises/État"], ["1914-18", "1re Guerre mondiale – 11 nov.", R], ["1919", "Traité de Versailles", GR], ["1939-45", "2de Guerre mondiale – Shoah", R]]);
    },
    resistance: function () {
      return timeline([["1940", "Défaite – Vichy (Pétain)", "#334155"], ["18/6/1940", "Appel du général de Gaulle", B], ["1943", "Jean Moulin unifie la Résistance", G], ["6/6/1944", "Débarquement en Normandie", O], ["25/8/1944", "Libération de Paris", G], ["8/5/1945", "Capitulation allemande", R]]);
    },
    ve_republique: function () {
      return timeline([["1958", "Constitution (28 sept. / 4 oct.)", R], ["1954-62", "Guerre d'Algérie", GR], ["1968", "Mai 68"], ["1974", "Majorité à 18 ans"], ["1975", "Loi Veil (IVG)", P], ["1981", "Abolition peine de mort (Badinter)", B], ["2013", "Mariage pour tous (Taubira)", G]]);
    },
    presidents: function () {
      return timeline([["1959", "Charles de Gaulle"], ["1969", "Georges Pompidou", GR, "décédé en mandat"], ["1974", "Valéry Giscard d'Estaing"], ["1981", "François Mitterrand", B, "réélu 1988"], ["1995", "Jacques Chirac", B, "réélu 2002"], ["2007", "Nicolas Sarkozy"], ["2012", "François Hollande"], ["2017", "Emmanuel Macron", R, "réélu 2022"]]);
    },
    naturalises: function () {
      return grid([["Marie Curie", ["2 prix Nobel", "Panthéon"], B], ["Joséphine Baker", ["Résistante", "artiste"], P], ["Marc Chagall", ["Opéra Garnier"], O], ["Romain Gary", ["2 Goncourt"], G], ["M. Yourcenar", ["1re femme", "Académie"], V], ["Dalida", ["« Bambino »"], R]], 2);
    },
    france_monde: function () {
      return grid([["68,6 M", ["habitants (2025)"], B], ["675 000 km²", ["métropole +", "outre-mer"], G], ["8 pays", ["frontaliers"], O], ["5 500 km", ["de côtes"], V], ["ONU", ["membre permanent", "droit de véto"], R], ["150+ pays", ["ambassades"], GR]], 2);
    },
    economie: function () {
      return hbars([["PIB mondial", 7, B], ["Agricole UE", 1, G], ["Maritime", 2, O]], "e rang").replace(/>(\d)e rang/g, ">$1e") +
        hbars([["Céréales UE", 24, G], ["CO₂ transports", 34, R], ["Commerce bateau", 90, B]], " %");
    },
    relief: function () {
      return svg(360, 160, '<polygon points="20,140 90,40 160,140" fill="' + B + '" fill-opacity=".2" stroke="' + B + '"/><polygon points="70,58 90,40 110,58" fill="#fff"/>' + txt(90, 155, "Mont-Blanc 4 810 m", 12, B, 700) +
        '<polygon points="200,140 245,80 290,140" fill="' + R + '" fill-opacity=".2" stroke="' + R + '"/>' + txt(245, 75, "🌋", 22) + txt(250, 155, "Piton Fournaise 2 600 m", 12, R, 700) +
        lines(330, 30, ["Loire", "Seine", "Garonne", "Rhône", "Rhin"], 11, "#0369a1", 700, 16));
    },
    culture: function () {
      return grid([["🏛️ Musées", ["gratuité,", "tarifs réduits"], B], ["📚 Médiathèques", ["millions de livres"], G], ["🎭 Festivals", ["Avignon, Cannes,", "Marciac"], O], ["🗝️ Patrimoine", ["Journées : sept.", "depuis 1984"], V]], 2);
    },
    musees: function () {
      return grid([["Louvre", ["1793 – La Joconde", "(Léonard de Vinci)"], B], ["Orsay", ["ex-gare 1900", "impressionnistes"], O]], 2, 165, 80);
    },
    monuments: function () {
      return grid([["🗼 Tour Eiffel", ["1889", "7 M visiteurs/an"], B], ["⛪ Mont-St-Michel", ["Normandie", "UNESCO"], G], ["🏰 Palais Papes", ["Avignon, XIVe", "UNESCO"], O]], 3, 108, 80);
    },
    fetes: function () {
      return timeline([["1er mai", "Fête du Travail (muguet) – férié 1947", R], ["8 mai", "Fin de la 2de Guerre mondiale"], ["9 mai", "Journée de l'Europe", "#003399"], ["21 juin", "Fête de la musique (1982)", V], ["14 juillet", "Fête nationale (1880)", B], ["11 nov.", "Armistice 1918", GR], ["9 déc.", "Laïcité", G]]);
    },
    sport: function () {
      return grid([["🚴 Tour de France", ["juillet, depuis 1903", "arrivée Champs-Élysées"], "#ca8a04"], ["⚽ Mondial", ["1998 (Brésil)", "2018 (Croatie)"], B], ["🥇 Paris 2024", ["64 médailles JO", "74 paralympiques"], R], ["🍷 Gastronomie", ["repas : UNESCO", "vin, fromages"], P]], 2);
    },
    logement: function () {
      return grid([["Propriétaire", ["acte chez", "le notaire"], B], ["Locataire (40 %)", ["bail, loyer,", "préavis"], G], ["HLM", ["plafonds de", "ressources"], O], ["Permis", ["de construire", "(mairie)"], GR]], 2);
    },
    route: function () {
      return hbars([["< 20 km/h", 68], ["> 50 km/h", 3750], ["Alcool > 0,8 g/l", 9000], ["Sans permis", 15000]], " €", R);
    },
    assurance: function () {
      return grid([["🏠 Habitation", ["incendie,", "dégât des eaux"], B], ["🚗 Véhicule", ["thermique, hybride,", "électrique"], O], ["🎒 Scolaire", ["activités des", "enfants"], G]], 3, 108, 80);
    },
    tabac: function () {
      return yesno([["Restaurant, gare, bar, travail", false, "Interdit"], ["Parcs, plages, abribus (2025)", false, "Interdit"], ["Abords écoles (2025)", false, "Interdit"], ["Rue (espace public ouvert)", true, "Autorisé"], ["Mégot par terre", false, "Amende"]]).replace("Signe religieux ?", "Fumer ? (loi Évin 1991 – 135 €)");
    },
    ecologie: function () {
      return grid([["🌡️ 19 °C", ["chauffage max"], R], ["🚿 55 °C", ["chauffe-eau"], O], ["♻️ Tri", ["biodéchets", "obligatoire 2024"], G], ["🚲 Vélo", ["trajets courts"], B]], 2);
    },
    sante: function () {
      return svg(360, 130, card(5, 20, 105, 85, B, "Cotisations", ["+ impôts"]) + arrow(112, 62, 128, 62) + card(130, 20, 105, 85, G, "Sécu (1945)", ["CPAM", "carte Vitale"]) + arrow(237, 62, 253, 62) + card(255, 20, 100, 85, O, "Mutuelle", ["complète le", "reste"]));
    },
    urgences: function () {
      return grid([["15", ["SAMU"], R], ["17", ["Police"], B], ["18", ["Pompiers"], R], ["112", ["Europe"], B], ["115", ["Hébergement"], G], ["119", ["Enfance"], O], ["3919", ["Violences conj."], P], ["3018", ["Harcèlement sco."], V], ["114", ["SMS sourds"], GR]], 3, 108, 60);
    },
    travail: function () {
      return grid([["35 h", ["durée légale", "par semaine"], B], ["SMIC", ["salaire minimum"], G], ["CDI / CDD", ["intérim"], O], ["Prud'hommes", ["litiges"], R]], 2);
    },
    emploi: function () {
      return grid([["France Travail", ["ARE, formations"], B], ["Missions Locales", ["moins de 25 ans"], G], ["CMA / CCI", ["créer son", "entreprise"], O], ["Fonction publ.", ["État, territoriale,", "hospitalière"], R]], 2);
    },
    mariage: function () {
      return grid([["💍 Mairie", ["seul mariage", "reconnu"], B], ["18 ans", ["(16 ans avec", "procureur)"], G], ["❌ Polygamie", ["infraction"], R], ["👶 Naissance", ["déclarer en", "5 jours"], O]], 2);
    },
    enfants: function () {
      return grid([["CIDE 1989", ["196 États"], B], ["Autorité", ["parentale", "art. 371-1"], G], ["❌ Violence", ["châtiments", "corporels interdits"], R], ["Héritage", ["pas de", "déshéritage total"], O]], 2);
    },
    ecoles: function () {
      return svg(360, 200, '<rect x="10" y="150" width="80" height="40" fill="' + G + '" rx="6"/>' + txt(50, 168, "Maternelle", 11, "#fff", 700) + txt(50, 183, "3 ans", 10, "#fff") +
        '<rect x="95" y="115" width="80" height="75" fill="' + B + '" rx="6"/>' + txt(135, 140, "Élémentaire", 11, "#fff", 700) + txt(135, 156, "6-11 ans", 10, "#fff") + txt(135, 171, "CP → CM2", 10, "#fff") +
        '<rect x="180" y="80" width="80" height="110" fill="' + O + '" rx="6"/>' + txt(220, 110, "Collège", 12, "#fff", 700) + txt(220, 126, "4 ans", 10, "#fff") +
        '<rect x="265" y="45" width="85" height="145" fill="' + R + '" rx="6"/>' + txt(307, 75, "Lycée", 12, "#fff", 700) + txt(307, 91, "3 ans", 10, "#fff") + txt(307, 106, "2de, 1re, Tle", 10, "#fff") +
        txt(90, 30, "Obligatoire de 3 à 16 ans", 13, B, 800) + txt(90, 50, "Majorité numérique : 15 ans", 12, P, 700));
    },
    ddhc: function () {
      return grid([["Art. 1", ["libres et égaux", "en droits"], B], ["Art. 4", ["ne pas nuire", "à autrui"], G], ["Art. 9", ["présumé", "innocent"], O], ["Art. 10-11", ["opinions,", "expression"], V], ["Art. 13", ["contribution", "commune (impôt)"], R], ["Art. 17", ["propriété", "inviolable"], GR]], 2);
    },
    charte: function () {
      return grid([["Liberté", ["opinions, vie privée", "vote = devoir civique"], B], ["Égalité", ["femmes = hommes", "instruction 16 ans"], GR], ["Fraternité", ["défense, impôts", "solidarité"], R]], 3, 108, 90);
    },
    ressources: function () {
      return grid([["Legifrance", ["lois et codes"], B], ["Vie-publique", ["institutions"], G], ["Conseil constit.", ["Constitution", "1946, 2004"], O], ["Examen civique", ["arrêté du", "10 oct. 2025"], R]], 2);
    }
  };

  /* Chiffres clés extraits automatiquement du texte */
  function keyNumbers(lesson) {
    var text = lesson.body.map(function (b) { return typeof b === "string" ? b : (b.ul || []).join(" ") + " " + (b.tip || "") + " " + (b.q || ""); }).join(" ");
    var re = /\b(1[0-9]{3}|20[0-9]{2}|\d[\d  ]*(?:,\d+)?\s?(?:%|ans|euros|km|millions?|mois|jours|heures|°C|m\b|habitants|députés|sénateurs|communes|départements|régions|pays|États))/g;
    var seen = {}, out = [], m;
    while ((m = re.exec(text)) && out.length < 8) {
      var k = m[1].trim(); if (seen[k]) continue; seen[k] = 1;
      var i = m.index, ctx = text.slice(Math.max(0, i - 50), i + k.length + 50);
      out.push({ k: k, ctx: ctx.replace(/^\S*\s/, "…").replace(/\s\S*$/, "…") });
    }
    return out;
  }

  window.FIGURES = {
    render: function (lesson) {
      var f = F[lesson.fig];
      var html = "";
      try { if (f) html = f(); } catch (e) { html = ""; }
      return html;
    },
    keyNumbers: keyNumbers,
    donut: donut
  };
})();
