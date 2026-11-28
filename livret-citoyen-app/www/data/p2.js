/* Livret du citoyen – Partie 2 : Système institutionnel et politique (pages 15 à 23) */
(function (L) {
var S1 = "I. Démocratie et État de droit";
var S2 = "II. Organisation territoriale de la République";
var S3 = "III. L'Union européenne et ses institutions";

L.push({
  id: "p2-1", part: 2, sec: S1, title: "Démocratie et État de droit", page: 16, icon: "⚖️", fig: "pouvoirs",
  body: [
    "La France est une démocratie et un État de droit, c'est-à-dire un système dans lequel la loi doit être respectée par tous, y compris par l'État. L'État de droit est une condition de la démocratie, en opposition à l'État arbitraire.",
    "Le principe de la démocratie est inscrit à l'article 2 de la Constitution de 1958 : « le Gouvernement du peuple, par le peuple et pour le peuple ».",
    "Ce pouvoir s'exerce à travers un système institutionnel structuré par la Constitution qui, en France, est approuvée par référendum, c'est-à-dire par un vote où les citoyens sont consultés directement.",
    "Notre Constitution actuelle est celle de la Vème République, adoptée en 1958.",
    { tip: "Les modifications de la Constitution doivent être approuvées par référendum ou par le Parlement réuni en Congrès." },
    "Les décisions de l'État respectent la Constitution française et la Déclaration des droits de l'homme et du citoyen de 1789, citée dans le préambule de la Constitution, où est aussi définie l'organisation de l'État.",
    "Les principes de l'État de droit sont la protection des libertés fondamentales, la séparation des trois pouvoirs et l'indépendance de la justice. Les trois pouvoirs sont :",
    { ul: [
      "le pouvoir législatif : élaborer et voter des lois (députés et sénateurs) ;",
      "le pouvoir exécutif : définir la politique de la Nation et mettre en œuvre les lois (gouvernement) ;",
      "le pouvoir judiciaire : rendre la justice (les juges)."
    ] },
    "Par ailleurs, les partis politiques se forment et exercent leur activité librement.",
    "L'administration exerce également ses missions dans le respect de la Constitution, des lois et des principes républicains. Elle agit sous le contrôle du juge."
  ],
  quiz: [
    ["Qu'est-ce qu'un État de droit ?", ["Un système dans lequel la loi doit être respectée par tous, y compris par l'État", "Un État où le chef décide seul", "Un État sans Constitution", "Un État religieux"], "La loi doit être respectée par tous, y compris par l'État."],
    ["À quoi s'oppose l'État de droit ?", ["À l'État arbitraire", "À la démocratie", "À la République", "À l'Union européenne"], "L'État de droit est une condition de la démocratie, en opposition à l'État arbitraire."],
    ["Quel article de la Constitution énonce « le Gouvernement du peuple, par le peuple et pour le peuple » ?", ["L'article 2", "L'article 1er", "L'article 3", "L'article 4"], "Article 2 de la Constitution de 1958."],
    ["Comment la Constitution actuelle a-t-elle été approuvée ?", ["Par référendum", "Par le Président seul", "Par les juges", "Par l'Union européenne"], "Elle est approuvée par référendum."],
    ["Comment peut-on modifier la Constitution ?", ["Par référendum ou par le Parlement réuni en Congrès", "Par un décret du Premier ministre", "Par un vote du conseil municipal", "Par une décision du Président seul"], "Par référendum ou par le Parlement réuni en Congrès."],
    ["Quel est le pouvoir législatif ?", ["Élaborer et voter les lois (députés et sénateurs)", "Rendre la justice", "Mettre en œuvre les lois", "Élire le Président"], "Le pouvoir législatif élabore et vote les lois."],
    ["Quel est le pouvoir exécutif ?", ["Définir la politique de la Nation et mettre en œuvre les lois (gouvernement)", "Voter les lois", "Rendre la justice", "Contrôler les élections"], "Le pouvoir exécutif : le gouvernement."],
    ["Qui exerce le pouvoir judiciaire ?", ["Les juges", "Les députés", "Les ministres", "Les maires"], "Le pouvoir judiciaire : rendre la justice (les juges)."],
    ["Quels sont les principes de l'État de droit ?", ["Protection des libertés fondamentales, séparation des trois pouvoirs, indépendance de la justice", "Religion d'État, armée, monnaie", "Parti unique et censure", "Pouvoir absolu du Président"], "Libertés fondamentales, séparation des pouvoirs, indépendance de la justice."],
    ["Sous le contrôle de qui l'administration agit-elle ?", ["Du juge", "Du maire", "Des partis politiques", "De l'Église"], "Elle agit sous le contrôle du juge."],
    ["De quelle République est la Constitution actuelle ?", ["La Ve République (1958)", "La IVe République", "La IIIe République", "La Ire République"], "La Vème République, adoptée en 1958."],
    ["Les partis politiques sont-ils libres ?", ["Oui, ils se forment et exercent leur activité librement", "Non, un seul parti est autorisé", "Ils doivent être approuvés par le Président", "Ils sont interdits"], "Les partis politiques se forment et exercent leur activité librement."]
  ],
  oral: [
    { q: "Qu'est-ce que la séparation des pouvoirs ?", a: "C'est un principe de l'État de droit. Il y a trois pouvoirs séparés : le pouvoir législatif, qui vote les lois (députés et sénateurs) ; le pouvoir exécutif, qui définit la politique de la Nation et applique les lois (gouvernement) ; le pouvoir judiciaire, qui rend la justice (les juges).", k: [["legislatif"], ["executif"], ["judiciaire"], ["lois", "voter"], ["gouvernement"], ["juges", "justice"], ["deputes", "senateurs", "parlement"]] },
    { q: "Qu'est-ce qu'un État de droit ?", a: "C'est un système où la loi doit être respectée par tous, y compris par l'État, à l'opposé de l'État arbitraire. Ses principes sont la protection des libertés fondamentales, la séparation des trois pouvoirs et l'indépendance de la justice. L'administration agit sous le contrôle du juge.", k: [["loi"], ["respectee par tous", "tous", "y compris l'etat"], ["arbitraire"], ["libertes fondamentales"], ["separation", "pouvoirs"], ["independance", "justice", "juge"]] }
  ]
});

L.push({
  id: "p2-1a", part: 2, sec: S1, title: "A. Les principales institutions de l'État", page: 16, icon: "🏛️", fig: "institutions",
  body: [
    { ul: [
      "Le Président de la République, chef de l'État et des armées, est élu au suffrage universel direct pour cinq ans, renouvelables une fois. Il nomme le Gouvernement (les ministres), issu de la majorité aux élections législatives, sur proposition du Premier ministre qui en dirige l'action.",
      "Le Parlement, composé de l'Assemblée nationale et du Sénat, vote les lois, et contrôle le Gouvernement. Les députés (Assemblée nationale), au nombre de 577, sont élus au suffrage universel direct tous les cinq ans lors des élections législatives. Les sénateurs (Sénat), au nombre de 348, sont élus au suffrage universel indirect pour un mandat de six ans.",
      "La justice est rendue par les juges. Elle règle les litiges entre les particuliers ou les entreprises, et entre les citoyens et l'administration. Elle sanctionne les infractions aux règles de droit par des peines prévues par la loi (exemples : emprisonnement, amende...)."
    ] },
    { tip: "Seuls les candidats qui ont obtenu 500 parrainages d'élus peuvent se présenter à l'élection présidentielle." },
    "Une institution spécifique, le Conseil constitutionnel, est chargé de veiller à la conformité des lois avec la Constitution. Il contrôle aussi la régularité des élections nationales."
  ],
  quiz: [
    ["Pour combien de temps le Président de la République est-il élu ?", ["5 ans, renouvelable une fois", "7 ans", "6 ans", "4 ans, sans limite"], "Il est élu au suffrage universel direct pour cinq ans, renouvelables une fois."],
    ["Comment le Président de la République est-il élu ?", ["Au suffrage universel direct", "Par le Parlement", "Par les sénateurs", "Par les maires"], "Au suffrage universel direct."],
    ["Le Président de la République est chef :", ["De l'État et des armées", "Du Parlement", "Du Sénat", "De la justice"], "Chef de l'État et des armées."],
    ["Qui dirige l'action du Gouvernement ?", ["Le Premier ministre", "Le Président du Sénat", "Le Conseil constitutionnel", "Le maire de Paris"], "Le Premier ministre dirige l'action du Gouvernement."],
    ["Combien y a-t-il de députés ?", ["577", "348", "101", "500"], "577 députés à l'Assemblée nationale."],
    ["Combien y a-t-il de sénateurs ?", ["348", "577", "100", "250"], "348 sénateurs."],
    ["Quelle est la durée du mandat des sénateurs ?", ["6 ans", "5 ans", "7 ans", "4 ans"], "Mandat de six ans, élus au suffrage universel indirect."],
    ["Comment sont élus les sénateurs ?", ["Au suffrage universel indirect", "Au suffrage universel direct", "Ils sont nommés par le Président", "Par tirage au sort"], "Au suffrage universel indirect."],
    ["De quoi est composé le Parlement ?", ["De l'Assemblée nationale et du Sénat", "Du Gouvernement et du Président", "Du Conseil constitutionnel", "Des conseils régionaux"], "Assemblée nationale + Sénat."],
    ["Que fait le Parlement ?", ["Il vote les lois et contrôle le Gouvernement", "Il rend la justice", "Il nomme le Président", "Il gère les communes"], "Le Parlement vote les lois et contrôle le Gouvernement."],
    ["Combien de parrainages faut-il pour se présenter à l'élection présidentielle ?", ["500 parrainages d'élus", "100 signatures de citoyens", "1 000 parrainages", "Aucun"], "Seuls les candidats qui ont obtenu 500 parrainages d'élus peuvent se présenter."],
    ["Quel est le rôle du Conseil constitutionnel ?", ["Veiller à la conformité des lois avec la Constitution et contrôler la régularité des élections nationales", "Voter le budget", "Nommer les ministres", "Juger les crimes"], "Il veille à la conformité des lois avec la Constitution."],
    ["Qui règle les litiges entre particuliers ou avec l'administration ?", ["La justice (les juges)", "Le Gouvernement", "Le Sénat", "Le préfet"], "La justice est rendue par les juges."],
    ["Tous les combien les députés sont-ils élus ?", ["Tous les cinq ans, lors des élections législatives", "Tous les six ans", "Tous les sept ans", "Tous les deux ans"], "Les députés sont élus tous les cinq ans au suffrage universel direct."],
    ["Qui nomme le Gouvernement ?", ["Le Président de la République, sur proposition du Premier ministre", "Le Sénat", "Les citoyens directement", "Le Conseil constitutionnel"], "Le Président nomme les ministres sur proposition du Premier ministre."]
  ],
  oral: [
    { q: "Présentez les principales institutions de la France.", a: "Le Président de la République, chef de l'État et des armées, est élu au suffrage universel direct pour 5 ans, renouvelable une fois ; il nomme le Premier ministre et le Gouvernement. Le Gouvernement détermine et conduit la politique de la Nation. Le Parlement, composé de l'Assemblée nationale (577 députés élus pour 5 ans) et du Sénat (348 sénateurs élus au suffrage indirect pour 6 ans), vote les lois et contrôle le Gouvernement. La justice est rendue par les juges. Le Conseil constitutionnel vérifie que les lois respectent la Constitution.", k: [["president"], ["5 ans", "cinq ans"], ["premier ministre", "gouvernement"], ["parlement"], ["assemblee nationale", "deputes", "577"], ["senat", "senateurs", "348"], ["juges", "justice"], ["conseil constitutionnel"]] },
    { q: "Quel est le rôle du Parlement ?", a: "Le Parlement, composé de l'Assemblée nationale et du Sénat, vote les lois au nom du peuple et contrôle le Gouvernement.", k: [["assemblee nationale"], ["senat"], ["vote les lois", "lois"], ["controle", "gouvernement"]] }
  ]
});

L.push({
  id: "p2-1b", part: 2, sec: S1, title: "B. Le droit de vote", page: 17, icon: "🗳️", fig: "vote",
  body: [
    "Le droit de vote est le droit reconnu aux citoyens d'exprimer leur volonté à l'occasion d'une élection.",
    "En France, le suffrage est universel, c'est-à-dire que l'ensemble des citoyens vote. Le premier vote au suffrage universel a eu lieu en 1848 mais ne concernait que les hommes en âge de voter. Les femmes françaises n'ont obtenu le droit de vote qu'en avril 1944 et ont voté pour la première fois un an plus tard, en avril 1945.",
    "À ce jour pour voter, il faut :",
    { ul: [
      "Avoir la nationalité française (ou être ressortissant d'un État membre de l'Union européenne pour les élections municipales ou les élections du Parlement européen),",
      "Être majeur (avoir au moins 18 ans),",
      "Ne pas avoir été privé de ses droits civiques,",
      "Être inscrit sur les listes électorales (possibilité de s'inscrire sur internet ou à la mairie de son lieu de résidence)."
    ] },
    "Si l'une de ces conditions n'est pas remplie, la personne ne pourra pas voter.",
    { tip: "La privation des droits civiques est une sanction pour des infractions graves, qui consiste à retirer à une personne certains de ses droits fondamentaux, tels que le droit de vote ou de se présenter à une élection." },
    "Le vote est personnel et secret. Il se déroule dans un bureau de vote, en passant par un isoloir afin de mettre son bulletin de vote dans une enveloppe, qui est ensuite déposée dans une urne. Il est interdit d'entrer à plusieurs dans un isoloir ainsi que de communiquer avec une personne située dans un autre isoloir.",
    "Lors des élections, les candidats disposent, dans chaque commune, de panneaux d'affichage électoral, où figure leur présentation afin d'informer les citoyens. Aucune dégradation n'est tolérée sur ces panneaux.",
    { h: "Pour voter, quel document dois-je présenter à mon arrivée en bureau de vote ?" },
    "Les Français ou les ressortissants de l'Union européenne doivent présenter une pièce d'identité (plus d'informations sur le site : https://www.service-public.gouv.fr/particuliers/vosdroits/F1361).",
    "La pièce d'identité n'est pas obligatoire dans les communes de moins de 1 000 habitants. Mais, en cas de doute, le président du bureau de vote peut vous demander de prouver votre identité par tout moyen."
  ],
  quiz: [
    ["En quelle année a eu lieu le premier vote au suffrage universel (masculin) ?", ["1848", "1789", "1944", "1958"], "En 1848, mais seulement pour les hommes."],
    ["Quand les femmes ont-elles obtenu le droit de vote en France ?", ["En avril 1944", "En 1848", "En 1958", "En 1789"], "Les femmes ont obtenu le droit de vote en avril 1944."],
    ["Quand les femmes ont-elles voté pour la première fois ?", ["En avril 1945", "En avril 1944", "En 1946", "En 1848"], "Un an plus tard, en avril 1945."],
    ["Un citoyen européen peut-il voter aux élections municipales en France ?", ["Oui, ainsi qu'aux élections du Parlement européen", "Non, jamais", "Oui, à toutes les élections", "Seulement à la présidentielle"], "Les ressortissants de l'UE votent aux municipales et aux européennes."],
    ["Laquelle n'est PAS une condition pour voter ?", ["Être propriétaire", "Être majeur", "Être inscrit sur les listes électorales", "Ne pas être privé de ses droits civiques"], "Les conditions : nationalité, majorité, droits civiques, inscription."],
    ["Où peut-on s'inscrire sur les listes électorales ?", ["Sur internet ou à la mairie de son lieu de résidence", "Uniquement à la préfecture", "À la banque", "Au commissariat"], "Sur internet ou à la mairie."],
    ["Qu'est-ce que la privation des droits civiques ?", ["Une sanction pour infractions graves qui retire par exemple le droit de vote", "Le fait de ne pas aller voter", "Une amende pour stationnement", "La perte de nationalité"], "Sanction pour infractions graves retirant certains droits fondamentaux."],
    ["Le vote en France est :", ["Personnel et secret", "Public et collectif", "Obligatoire et public", "Familial"], "Le vote est personnel et secret."],
    ["Où met-on son bulletin dans l'enveloppe ?", ["Dans l'isoloir", "Devant tout le monde", "Chez soi", "Dans la rue"], "On passe par un isoloir pour mettre son bulletin dans une enveloppe."],
    ["Où dépose-t-on l'enveloppe ?", ["Dans une urne", "Dans une boîte aux lettres", "Au guichet de la mairie", "On la garde"], "L'enveloppe est déposée dans une urne."],
    ["Peut-on entrer à plusieurs dans un isoloir ?", ["Non, c'est interdit", "Oui, en famille", "Oui, à deux", "Oui, si on le demande"], "Il est interdit d'entrer à plusieurs dans un isoloir."],
    ["Peut-on dégrader un panneau d'affichage électoral ?", ["Non, aucune dégradation n'est tolérée", "Oui, après les élections", "Oui, si on n'est pas d'accord", "Oui, la nuit"], "Aucune dégradation n'est tolérée sur ces panneaux."],
    ["Dans quelles communes la pièce d'identité n'est-elle pas obligatoire pour voter ?", ["Les communes de moins de 1 000 habitants", "Les communes de plus de 10 000 habitants", "Paris uniquement", "Toutes les communes"], "Dans les communes de moins de 1 000 habitants (le président du bureau peut demander une preuve)."],
    ["Quel document présenter au bureau de vote ?", ["Une pièce d'identité", "Un relevé bancaire", "Un contrat de travail", "Un diplôme"], "Une pièce d'identité."],
    ["Que signifie « suffrage universel » ?", ["L'ensemble des citoyens vote", "Seuls les hommes votent", "Seuls les élus votent", "On vote pour l'univers"], "Le suffrage est universel : l'ensemble des citoyens vote."]
  ],
  oral: [
    { q: "Quelles sont les conditions pour voter en France ?", a: "Il faut avoir la nationalité française (ou être citoyen de l'Union européenne pour les municipales et européennes), être majeur (18 ans), ne pas avoir été privé de ses droits civiques et être inscrit sur les listes électorales, sur internet ou à la mairie.", k: [["nationalite francaise", "francais"], ["majeur", "18 ans"], ["droits civiques", "prive"], ["inscrit", "listes electorales"], ["union europeenne", "municipales", "europeennes"]] },
    { q: "Comment se déroule un vote ?", a: "Le vote est personnel et secret. Dans le bureau de vote, je présente ma pièce d'identité, je prends les bulletins, je passe seul dans l'isoloir pour mettre mon bulletin dans l'enveloppe, puis je la dépose dans l'urne.", k: [["personnel"], ["secret"], ["bureau de vote"], ["piece d'identite", "identite"], ["isoloir"], ["enveloppe", "bulletin"], ["urne"]] },
    { q: "Depuis quand les femmes votent-elles en France ?", a: "Les femmes ont obtenu le droit de vote en avril 1944 et ont voté pour la première fois en avril 1945. Avant, le suffrage universel de 1848 ne concernait que les hommes.", k: [["1944"], ["1945"], ["1848", "hommes"]] }
  ]
});

L.push({
  id: "p2-1c", part: 2, sec: S1, title: "Les principales élections en France (schéma)", page: 18, icon: "🗺️", fig: "elections",
  body: [
    { h: "Les principales élections en France :" },
    "Citoyens (Tous les Françaises et Français âgés de plus de 18 ans et qui n'ont pas été privés du droit de vote par une décision de justice).",
    { ul: [
      "Les citoyens élisent les Régions : conseillers régionaux, élus pour 6 ans.",
      "Les citoyens élisent les Départements : conseillers départementaux, élus pour 6 ans.",
      "Les citoyens élisent les Communes : maire, conseillers municipaux élus pour 6 ans.",
      "Les élus des régions, départements et communes élisent les sénateurs.",
      "Les citoyens élisent l'Assemblée nationale.",
      "Le PARLEMENT vote les lois au nom du peuple. Il est composé de : l'ASSEMBLÉE NATIONALE et du SÉNAT. Il contrôle le Gouvernement.",
      "Les citoyens élisent le PRÉSIDENT DE LA RÉPUBLIQUE, élu pour 5 ans.",
      "Le Président nomme le Premier ministre.",
      "Le GOUVERNEMENT détermine et conduit la politique de la Nation."
    ] }
  ],
  quiz: [
    ["Pour combien de temps sont élus les conseillers régionaux ?", ["6 ans", "5 ans", "4 ans", "7 ans"], "Conseillers régionaux élus pour 6 ans."],
    ["Pour combien de temps sont élus les conseillers départementaux ?", ["6 ans", "5 ans", "3 ans", "9 ans"], "Conseillers départementaux élus pour 6 ans."],
    ["Pour combien de temps sont élus le maire et les conseillers municipaux ?", ["6 ans", "5 ans", "4 ans", "7 ans"], "Maire et conseillers municipaux : 6 ans."],
    ["Qui élit les sénateurs ?", ["Les élus des régions, départements et communes", "Les citoyens directement", "Le Président", "Les députés"], "Les élus locaux élisent les sénateurs (suffrage indirect)."],
    ["Qui détermine et conduit la politique de la Nation ?", ["Le Gouvernement", "Le Sénat", "Les communes", "Le Conseil constitutionnel"], "Le Gouvernement détermine et conduit la politique de la Nation."],
    ["Qui nomme le Premier ministre ?", ["Le Président de la République", "L'Assemblée nationale", "Le Sénat", "Les citoyens"], "Le Président nomme le Premier ministre."]
  ],
  oral: [
    { q: "Expliquez qui élit qui en France.", a: "Les citoyens de plus de 18 ans élisent directement le Président de la République pour 5 ans, les députés de l'Assemblée nationale, les conseillers régionaux, départementaux et municipaux pour 6 ans. Les élus locaux élisent les sénateurs. Le Président nomme le Premier ministre, et le Parlement contrôle le Gouvernement.", k: [["president"], ["deputes", "assemblee"], ["regionaux", "departementaux", "municipaux", "maire"], ["6 ans", "six ans"], ["senateurs"], ["premier ministre", "nomme"]] }
  ]
});

L.push({
  id: "p2-2", part: 2, sec: S2, title: "Organisation territoriale : décentralisation", page: 19, icon: "🧭", fig: "territoires",
  body: [
    "En France, dans le cadre de la décentralisation, l'État transfère des compétences et des moyens à d'autres autorités, appelées collectivités territoriales. Il en existe plusieurs niveaux : les communes, les départements, les régions et les collectivités d'outre-mer.",
    "Dans ces territoires, l'État est représenté par les préfets de région et de département (ou par les hauts commissaires dans certaines collectivités d'outre-mer)."
  ],
  quiz: [
    ["Qu'est-ce que la décentralisation ?", ["L'État transfère des compétences et des moyens aux collectivités territoriales", "L'État concentre tous les pouvoirs à Paris", "La sortie de l'Union européenne", "La séparation de l'Église et de l'État"], "Dans le cadre de la décentralisation, l'État transfère compétences et moyens."],
    ["Quels sont les niveaux de collectivités territoriales ?", ["Communes, départements, régions et collectivités d'outre-mer", "Villes et villages seulement", "Cantons et quartiers", "États fédérés"], "Communes, départements, régions et collectivités d'outre-mer."],
    ["Qui représente l'État dans les territoires ?", ["Les préfets de région et de département", "Les maires", "Les députés", "Les juges"], "L'État est représenté par les préfets (ou hauts commissaires dans certaines collectivités d'outre-mer)."]
  ],
  oral: [
    { q: "Qu'est-ce que la décentralisation et qui représente l'État dans les territoires ?", a: "La décentralisation, c'est quand l'État transfère des compétences et des moyens aux collectivités territoriales : communes, départements, régions et collectivités d'outre-mer. Dans les territoires, l'État est représenté par les préfets de région et de département, ou des hauts commissaires dans certaines collectivités d'outre-mer.", k: [["transfere", "competences", "moyens"], ["collectivites territoriales", "collectivites"], ["communes"], ["departements"], ["regions"], ["prefet", "prefets"]] }
  ]
});

L.push({
  id: "p2-2a", part: 2, sec: S2, title: "A. Les communes", page: 19, icon: "🏘️", fig: "commune",
  body: [
    "La France compte 34 875 communes au 1er janvier 2025.",
    "Chaque commune est gérée par un maire et un conseil municipal élu pour six ans. Les élections municipales permettent aux citoyens français et aux ressortissants de l'Union européenne de voter et de se présenter comme candidats.",
    "Les communes sont responsables notamment des écoles primaires publiques (maternelles et élémentaires), des activités sportives et culturelles, de l'entretien des routes communales. Elles tiennent les registres de l'état civil, c'est-à-dire qu'elles enregistrent les naissances, les mariages, les décès.",
    { note: "Illustration de la façade d'un hôtel de ville." },
    "Enfin, les communes sont regroupées en intercommunalités (communautés de communes, métropoles...), qui gèrent des services publics : eau, assainissement, déchets, transports urbains..."
  ],
  quiz: [
    ["Combien la France compte-t-elle de communes au 1er janvier 2025 ?", ["34 875", "101", "18", "577"], "34 875 communes."],
    ["Qui gère une commune ?", ["Un maire et un conseil municipal", "Un préfet", "Un député", "Un conseiller régional"], "Un maire et un conseil municipal élu pour six ans."],
    ["De quelles écoles les communes sont-elles responsables ?", ["Les écoles primaires publiques (maternelles et élémentaires)", "Les collèges", "Les lycées", "Les universités"], "Les écoles primaires publiques."],
    ["Qui tient les registres de l'état civil (naissances, mariages, décès) ?", ["La commune", "La région", "Le département", "L'Union européenne"], "Les communes tiennent les registres de l'état civil."],
    ["Qui peut voter et être candidat aux élections municipales ?", ["Les citoyens français et les ressortissants de l'Union européenne", "Seulement les Français", "Tous les étrangers", "Seulement les propriétaires"], "Citoyens français et ressortissants de l'UE."],
    ["Que gèrent les intercommunalités ?", ["Des services publics : eau, assainissement, déchets, transports urbains", "L'armée", "Les lycées", "La politique étrangère"], "Eau, assainissement, déchets, transports urbains…"],
    ["Citez un exemple d'intercommunalité :", ["Une métropole ou une communauté de communes", "Une région", "Un département", "Un canton"], "Communautés de communes, métropoles…"]
  ],
  oral: [
    { q: "Quel est le rôle de la commune ?", a: "La commune est gérée par un maire et un conseil municipal élus pour six ans. Elle s'occupe des écoles maternelles et élémentaires publiques, des activités sportives et culturelles, des routes communales et tient l'état civil : naissances, mariages, décès. La France compte 34 875 communes regroupées en intercommunalités pour l'eau, les déchets, les transports.", k: [["maire"], ["conseil municipal"], ["six ans", "6 ans"], ["ecoles", "maternelles", "elementaires", "primaires"], ["etat civil", "naissances", "mariages", "deces"], ["routes", "sport", "cultur"], ["intercommunal", "eau", "dechets", "transports"]] }
  ]
});

L.push({
  id: "p2-2b", part: 2, sec: S2, title: "B. Les départements – C. Les régions", page: 19, icon: "🗾", fig: "niveaux",
  body: [
    { h: "B. Les départements" },
    "Ils sont administrés par les conseils départementaux. Ils sont notamment responsables des collèges publics, de l'action sociale, de l'entretien des routes départementales, de la protection de l'enfance et de l'aide aux personnes âgées.",
    "La France compte 101 départements, dont 96 en métropole et 5 en outre-mer. Le département le plus récent est Mayotte, créé en 2011.",
    { h: "C. Les régions" },
    "La France compte 13 régions métropolitaines administrées par les conseils régionaux et 5 régions en outre-mer, soit 18 régions en tout.",
    "Elles sont chargées notamment des transports publics, du développement économique, de la formation professionnelle et de la construction et l'entretien des lycées publics."
  ],
  quiz: [
    ["Combien la France compte-t-elle de départements ?", ["101", "96", "18", "13"], "101 départements, dont 96 en métropole et 5 en outre-mer."],
    ["Combien de départements en métropole ?", ["96", "101", "95", "13"], "96 en métropole."],
    ["Quel est le département le plus récent ?", ["Mayotte, créé en 2011", "La Réunion", "La Guyane", "La Corse"], "Mayotte, créé en 2011."],
    ["De quels établissements scolaires les départements sont-ils responsables ?", ["Les collèges publics", "Les lycées publics", "Les écoles maternelles", "Les universités"], "Les départements : collèges publics."],
    ["De quels établissements scolaires les régions sont-elles responsables ?", ["Les lycées publics", "Les collèges", "Les écoles primaires", "Les crèches"], "Les régions : construction et entretien des lycées publics."],
    ["Combien la France compte-t-elle de régions métropolitaines ?", ["13", "18", "22", "5"], "13 régions métropolitaines."],
    ["Combien la France compte-t-elle de régions au total ?", ["18", "13", "22", "101"], "13 en métropole + 5 en outre-mer = 18."],
    ["Qui administre les départements ?", ["Les conseils départementaux", "Les conseils régionaux", "Les maires", "Le Sénat"], "Les conseils départementaux."],
    ["Laquelle de ces missions relève du département ?", ["La protection de l'enfance et l'aide aux personnes âgées", "La formation professionnelle", "L'état civil", "La défense nationale"], "Action sociale, protection de l'enfance, aide aux personnes âgées."],
    ["Laquelle de ces missions relève de la région ?", ["Les transports publics, le développement économique et la formation professionnelle", "L'état civil", "Les écoles maternelles", "L'aide aux personnes âgées"], "Les régions : transports, économie, formation professionnelle, lycées."]
  ],
  oral: [
    { q: "Quelle est la différence entre la commune, le département et la région ?", a: "La commune, gérée par le maire, s'occupe des écoles primaires et de l'état civil. Le département, géré par le conseil départemental, s'occupe des collèges, de l'action sociale, de la protection de l'enfance, des personnes âgées et des routes départementales. La région, gérée par le conseil régional, s'occupe des lycées, des transports, du développement économique et de la formation professionnelle. Il y a 101 départements et 18 régions.", k: [["commune", "maire"], ["ecoles", "etat civil"], ["departement", "colleges"], ["action sociale", "enfance", "personnes agees"], ["region", "lycees"], ["transports", "economique", "formation"], ["101"], ["18", "13"]] }
  ]
});

L.push({
  id: "p2-2d", part: 2, sec: S2, title: "D. L'outre-mer et carte administrative", page: 20, icon: "🏝️", fig: "outremer",
  body: [
    "La France compte 12 territoires d'outre-mer (situés en dehors de la France métropolitaine).",
    { h: "5 sont à la fois des départements et des régions :" },
    { ul: ["Guadeloupe", "Martinique", "Mayotte", "Guyane", "La Réunion"] },
    { h: "7 sont des collectivités d'outre-mer à statut particulier :" },
    { ul: ["Nouvelle-Calédonie", "Polynésie française", "Saint-Martin", "Saint-Barthélémy", "Saint-Pierre-et-Miquelon", "Terres australes et antarctiques françaises", "Wallis-et-Futuna"] },
    { tip: "La Martinique, La Guadeloupe, Saint-Martin et Saint-Barthélemy sont des îles qui constituent les Antilles françaises." },
    { h: "Carte administrative de la France (page 21)" },
    "Les 13 régions métropolitaines et leur préfecture de région : Hauts-de-France (Lille), Normandie (Rouen), Bretagne (Rennes), Pays-de-la-Loire (Nantes), Centre-Val de Loire (Orléans), Île-de-France (Paris), Grand-Est (Strasbourg), Bourgogne-Franche-Comté (Dijon), Auvergne-Rhône-Alpes (Lyon), Nouvelle-Aquitaine (Bordeaux), Occitanie (Toulouse), Provence-Alpes-Côte d'Azur (Marseille), Corse (Ajaccio).",
    "Outre-mer : Guadeloupe 971 (Basse-Terre), Martinique 972 (Fort-de-France), Guyane 973 (Cayenne), La Réunion 974 (Saint-Denis), Saint-Pierre-et-Miquelon 975, Mayotte 976 (Mamoudzou), Saint-Barthélemy 977, Saint-Martin 978, Terres australes et antarctiques françaises 984, Wallis-et-Futuna 986, Polynésie française 987, Nouvelle-Calédonie 988.",
    { note: "Les départements non colorés sur la carte (hors Île-de-France) sont les collectivités d'outre-mer à statut particulier." }
  ],
  quiz: [
    ["Combien la France compte-t-elle de territoires d'outre-mer ?", ["12", "5", "7", "18"], "12 territoires d'outre-mer."],
    ["Combien de territoires d'outre-mer sont à la fois départements et régions ?", ["5", "7", "12", "3"], "5 : Guadeloupe, Martinique, Mayotte, Guyane, La Réunion."],
    ["Lequel de ces territoires est à la fois un département et une région ?", ["La Réunion", "La Nouvelle-Calédonie", "La Polynésie française", "Wallis-et-Futuna"], "La Réunion fait partie des 5 départements-régions d'outre-mer."],
    ["Laquelle de ces collectivités est à statut particulier ?", ["La Nouvelle-Calédonie", "La Martinique", "La Guyane", "Mayotte"], "La Nouvelle-Calédonie est une collectivité à statut particulier."],
    ["Quelles îles constituent les Antilles françaises ?", ["Martinique, Guadeloupe, Saint-Martin et Saint-Barthélemy", "La Réunion et Mayotte", "Tahiti et Wallis", "Corse et Sardaigne"], "Martinique, Guadeloupe, Saint-Martin, Saint-Barthélemy."],
    ["Quelle est la préfecture de la région Auvergne-Rhône-Alpes ?", ["Lyon", "Grenoble", "Clermont-Ferrand", "Dijon"], "Lyon."],
    ["Quelle est la préfecture de la région Occitanie ?", ["Toulouse", "Montpellier", "Marseille", "Bordeaux"], "Toulouse."],
    ["Quelle est la préfecture de la région Grand-Est ?", ["Strasbourg", "Metz", "Nancy", "Reims"], "Strasbourg."],
    ["Quelle est la préfecture de la Guyane ?", ["Cayenne", "Fort-de-France", "Basse-Terre", "Saint-Denis"], "Cayenne (973)."],
    ["Où se trouve la Guyane ?", ["En Amérique du Sud", "Dans l'océan Indien", "Dans le Pacifique", "En Europe"], "La Guyane est en Amérique du Sud (voir partie géographie)."],
    ["Quelle est la préfecture de la région Nouvelle-Aquitaine ?", ["Bordeaux", "Limoges", "Poitiers", "Toulouse"], "Bordeaux."]
  ],
  oral: [
    { q: "Citez des territoires d'outre-mer.", a: "La France compte 12 territoires d'outre-mer. Cinq sont des départements et régions : Guadeloupe, Martinique, Guyane, La Réunion et Mayotte. Sept sont des collectivités à statut particulier : Nouvelle-Calédonie, Polynésie française, Saint-Martin, Saint-Barthélemy, Saint-Pierre-et-Miquelon, Terres australes et antarctiques françaises, Wallis-et-Futuna.", k: [["12", "douze"], ["guadeloupe"], ["martinique"], ["guyane"], ["reunion"], ["mayotte"], ["nouvelle-caledonie", "nouvelle caledonie"], ["polynesie"]] }
  ]
});

L.push({
  id: "p2-3", part: 2, sec: S3, title: "L'Union européenne", page: 22, icon: "🇪🇺", fig: "ue",
  body: [
    "La France est l'un des pays à l'origine de la construction européenne.",
    "Après la Communauté Européenne du Charbon et de l'Acier (1951), le traité de Rome instaure en 1957 la Communauté économique européenne entre six pays fondateurs dont la France. Son objectif est de créer une union solide entre les peuples européens et de promouvoir la paix en Europe à l'issue de la Seconde guerre mondiale.",
    "Le drapeau européen, avec ses 12 étoiles, symbolise l'unité et l'harmonie entre les Européens.",
    "En 1992, avec la signature du traité de Maastricht, l'Union européenne est créée et renforce la coopération des États membres. Aujourd'hui, l'Union compte 27 États membres qui partagent des principes démocratiques. La Charte des droits fondamentaux de l'Union européenne, adoptée en 2000, garantit les droits des personnes.",
    { h: "A. Les pays membres de l'Union européenne et leur date d'entrée (ou de sortie) dans l'Union" },
    { ul: [
      "1957 : France, Allemagne, Italie, Belgique, Pays-Bas, Luxembourg (6 membres – pays fondateurs)",
      "1973 : Royaume-Uni, Irlande et Danemark (9 membres)",
      "1981 : Grèce (10 membres)",
      "1986 : Espagne et Portugal (12 membres)",
      "1990 : Extension à la RDA avec la réunification allemande",
      "1995 : Autriche, Suède et Finlande (15 membres)",
      "2004 : Pologne, République Tchèque, Hongrie, Slovaquie, Slovénie, Lettonie, Lituanie, Estonie, Malte et Chypre (25 membres)",
      "2007 : Roumanie et Bulgarie (27 membres)",
      "2013 : Croatie (28 membres)",
      "2020 : Le Royaume-Uni quitte l'Union européenne (Brexit) (27 membres)"
    ] },
    { note: "Carte « La construction européenne » – Source : Europa.eu, Cartographie : Dario Ingiusto, © DILA 2021 | vie-publique.fr" },
    "Depuis 1992, les citoyens français sont aussi citoyens européens. Tous les cinq ans, ils élisent les députés du Parlement européen, qui siège à Strasbourg, en France.",
    "Les citoyens européens sont libres de circuler, de travailler, d'étudier, de s'installer dans les autres pays de l'Union européenne. Dans ce cas, ils peuvent voter aux élections locales du pays dans lequel ils sont installés.",
    "L'Union européenne a pour hymne l'Ode à la joie, adopté en 1985, extrait de la Neuvième symphonie de Ludwig van Beethoven. Cet hymne symbolise les valeurs de liberté, paix et solidarité.",
    { tip: "Lors de sa déclaration du 9 mai 1950, Robert Schuman, alors ministre français des affaires étrangères, présenta les bases de la coopération européenne qui sera par la suite considérée comme l'acte de naissance de ce qu'est aujourd'hui l'Union Européenne." },
    "La devise de l'Union européenne, adoptée en 2020, est « Unie dans la diversité ».",
    "Depuis le 1er janvier 2002 sont mis en circulation des pièces et billets en euros. La France partage cette monnaie unique avec désormais 20 autres pays membres de l'Union européenne.",
    "Par ailleurs, la journée de l'Europe est célébrée le 9 mai afin de commémorer la paix et l'unité en Europe."
  ],
  quiz: [
    ["Quel traité instaure la Communauté économique européenne en 1957 ?", ["Le traité de Rome", "Le traité de Maastricht", "Le traité de Versailles", "Le traité de Lisbonne"], "Le traité de Rome (1957)."],
    ["Combien de pays fondateurs en 1957 ?", ["6", "9", "12", "27"], "Six pays fondateurs dont la France."],
    ["Quels sont les six pays fondateurs ?", ["France, Allemagne, Italie, Belgique, Pays-Bas, Luxembourg", "France, Espagne, Portugal, Italie, Grèce, Belgique", "France, Royaume-Uni, Allemagne, Irlande, Danemark, Italie", "France, Suisse, Autriche, Allemagne, Italie, Belgique"], "France, Allemagne, Italie, Belgique, Pays-Bas, Luxembourg."],
    ["En quelle année a été créée la CECA ?", ["1951", "1957", "1992", "1945"], "Communauté européenne du charbon et de l'acier : 1951."],
    ["Quel était l'objectif de la construction européenne ?", ["Créer une union solide entre les peuples et promouvoir la paix après la Seconde Guerre mondiale", "Créer une armée unique", "Supprimer les langues nationales", "Remplacer les Constitutions"], "Union solide et paix en Europe après la Seconde Guerre mondiale."],
    ["Combien d'étoiles a le drapeau européen ?", ["12", "27", "6", "15"], "12 étoiles, qui symbolisent l'unité et l'harmonie."],
    ["Quel traité crée l'Union européenne en 1992 ?", ["Le traité de Maastricht", "Le traité de Rome", "Le traité de Paris", "Le traité de Nice"], "Traité de Maastricht (1992)."],
    ["Combien l'Union européenne compte-t-elle d'États membres aujourd'hui ?", ["27", "28", "12", "6"], "27 États membres."],
    ["Quand a été adoptée la Charte des droits fondamentaux de l'UE ?", ["2000", "1992", "1957", "2020"], "En 2000."],
    ["Quand le Royaume-Uni a-t-il quitté l'UE (Brexit) ?", ["2020", "2016", "2013", "2004"], "En 2020."],
    ["Quel pays a rejoint l'UE en 2013 ?", ["La Croatie", "La Pologne", "La Roumanie", "La Grèce"], "La Croatie (28 membres)."],
    ["En quelle année l'Espagne et le Portugal ont-ils adhéré ?", ["1986", "1981", "1973", "1995"], "1986."],
    ["Où siège le Parlement européen ?", ["À Strasbourg, en France", "À Bruxelles", "À Paris", "À Francfort"], "Le Parlement européen siège à Strasbourg."],
    ["Tous les combien élit-on les députés européens ?", ["Tous les cinq ans", "Tous les six ans", "Tous les quatre ans", "Tous les sept ans"], "Tous les cinq ans."],
    ["Quel est l'hymne de l'Union européenne ?", ["L'Ode à la joie (Beethoven)", "La Marseillaise", "Le Chant des partisans", "Le Boléro de Ravel"], "L'Ode à la joie, extrait de la 9e symphonie de Beethoven, adopté en 1985."],
    ["Quelle est la devise de l'Union européenne ?", ["« Unie dans la diversité »", "« Liberté, égalité, fraternité »", "« L'union fait la force »", "« Paix et prospérité »"], "Adoptée en 2020 : « Unie dans la diversité »."],
    ["Depuis quand les pièces et billets en euros circulent-ils ?", ["Le 1er janvier 2002", "1992", "1999", "1957"], "Depuis le 1er janvier 2002."],
    ["Avec combien d'autres pays la France partage-t-elle l'euro ?", ["20 autres pays", "26 autres pays", "11 autres pays", "5 autres pays"], "La France partage l'euro avec 20 autres pays membres (21 pays au total)."],
    ["Quel jour est célébrée la journée de l'Europe ?", ["Le 9 mai", "Le 14 juillet", "Le 8 mai", "Le 1er janvier"], "Le 9 mai, pour commémorer la paix et l'unité en Europe."],
    ["Qui a fait la déclaration du 9 mai 1950, acte de naissance de l'UE ?", ["Robert Schuman", "Charles de Gaulle", "Jean Monnet", "Victor Hugo"], "Robert Schuman, ministre français des affaires étrangères."],
    ["Un citoyen européen installé dans un autre pays de l'UE peut :", ["Voter aux élections locales de ce pays", "Voter à toutes les élections nationales", "Ne voter nulle part", "Voter uniquement à la présidentielle"], "Il peut voter aux élections locales du pays d'installation."],
    ["Depuis quand les citoyens français sont-ils aussi citoyens européens ?", ["1992", "1957", "2002", "1951"], "Depuis 1992 (traité de Maastricht)."]
  ],
  oral: [
    { q: "Que savez-vous de l'Union européenne ?", a: "La France est un des six pays fondateurs. Après la CECA en 1951, le traité de Rome crée la CEE en 1957 pour garantir la paix après la Seconde Guerre mondiale. Le traité de Maastricht crée l'Union européenne en 1992. Elle compte 27 États membres. Son drapeau a 12 étoiles, son hymne est l'Ode à la joie de Beethoven, sa devise « Unie dans la diversité ». L'euro circule depuis 2002 et la journée de l'Europe est le 9 mai. Le Parlement européen siège à Strasbourg.", k: [["fondateur", "six pays", "6 pays"], ["1957", "rome"], ["1992", "maastricht"], ["27"], ["paix"], ["12 etoiles", "drapeau"], ["ode a la joie", "beethoven"], ["unie dans la diversite"], ["euro", "2002"], ["strasbourg"], ["9 mai"]] },
    { q: "Quels droits donne la citoyenneté européenne ?", a: "Depuis 1992 les Français sont citoyens européens. Ils élisent tous les cinq ans les députés du Parlement européen à Strasbourg. Ils peuvent circuler, travailler, étudier et s'installer librement dans les autres pays de l'Union et y voter aux élections locales.", k: [["1992"], ["parlement europeen", "deputes"], ["circuler"], ["travailler", "etudier", "installer"], ["elections locales", "voter"]] }
  ]
});

L.push({
  id: "p2-3b", part: 2, sec: S3, title: "B. Les étapes clés de la construction européenne", page: 23, icon: "📅", fig: "frise_ue",
  body: [
    { ul: [
      "1951 : Création de la Communauté européenne du charbon et de l'acier (CECA).",
      "1957 : Création de la Communauté économique européenne (CEE). Marché commun.",
      "1958 : Création de la Commission européenne, organe exécutif de l'Union européenne situé à Bruxelles (Belgique).",
      "1992 : Création de l'Union européenne. Création de la citoyenneté européenne. Création de la Banque centrale européenne (BCE), mise en place le 1er juin 1998 à Francfort (Allemagne) et préparation de la monnaie unique.",
      "2002 : Mise en circulation des pièces et billets en euros dans 12 pays de l'Union européenne (21 aujourd'hui)."
    ] }
  ],
  quiz: [
    ["Que crée-t-on en 1958 ?", ["La Commission européenne, organe exécutif situé à Bruxelles", "L'euro", "La CECA", "Le Parlement européen à Strasbourg"], "1958 : création de la Commission européenne à Bruxelles."],
    ["Où se trouve la Commission européenne ?", ["À Bruxelles (Belgique)", "À Strasbourg", "À Francfort", "À Rome"], "Bruxelles, Belgique."],
    ["Où se trouve la Banque centrale européenne ?", ["À Francfort (Allemagne)", "À Bruxelles", "À Paris", "À Luxembourg"], "BCE mise en place le 1er juin 1998 à Francfort."],
    ["Dans combien de pays l'euro a-t-il été mis en circulation en 2002 ?", ["12 pays", "21 pays", "27 pays", "6 pays"], "12 pays en 2002 (21 aujourd'hui)."],
    ["Que crée la CEE en 1957 ?", ["Un marché commun", "Une monnaie unique", "Une armée commune", "Une Constitution européenne"], "La CEE crée le marché commun."],
    ["Quand la BCE a-t-elle été mise en place ?", ["Le 1er juin 1998", "Le 1er janvier 2002", "En 1957", "En 1992"], "Créée en 1992, mise en place le 1er juin 1998."],
    ["Quelle est l'étape de 1992 ?", ["Création de l'Union européenne, de la citoyenneté européenne et de la BCE", "Création de la CECA", "Entrée de la Croatie", "Mise en circulation de l'euro"], "1992 : UE, citoyenneté européenne, BCE."]
  ],
  oral: [
    { q: "Donnez les grandes dates de la construction européenne.", a: "1951 : CECA. 1957 : traité de Rome et CEE, marché commun. 1958 : Commission européenne à Bruxelles. 1992 : traité de Maastricht, création de l'Union européenne, de la citoyenneté européenne et de la BCE. 2002 : euro en circulation dans 12 pays, 21 aujourd'hui.", k: [["1951", "ceca"], ["1957", "cee", "rome"], ["1958", "commission"], ["1992", "maastricht", "union europeenne"], ["2002", "euro"]] }
  ]
});

})(window.LESSONS);
