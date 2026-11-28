/* Livret du citoyen – Mai 2026 – Avant-propos + Partie 1 (pages 3 à 14)
   Format d'une leçon :
   body : chaînes = paragraphes ; {h} sous-titre ; {ul:[...]} liste ; {tip} encadré « ampoule » ;
          {q} citation ; {fig} schéma dessiné ; {note} légende d'image
   quiz : [question, [bonne réponse, mauvaise, mauvaise, ...], explication]   (la 1re réponse est la bonne, l'ordre est mélangé à l'affichage)
   oral : {q: question, a: réponse modèle, k: [[mots-clés acceptés], ...]}
*/
window.PARTS = [
  { n: 0, title: "Avant-propos", color: "#5b6b8c", icon: "📘" },
  { n: 1, title: "Principes et valeurs de la République", color: "#000091", icon: "🇫🇷" },
  { n: 2, title: "Système institutionnel et politique", color: "#6a4cff", icon: "🏛️" },
  { n: 3, title: "Droits et devoirs des citoyens", color: "#0a8a6a", icon: "⚖️" },
  { n: 4, title: "Histoire, géographie et culture", color: "#c2410c", icon: "🗺️" },
  { n: 5, title: "Vivre dans la société française", color: "#be185d", icon: "🏠" },
  { n: 6, title: "Annexes", color: "#475569", icon: "📜" }
];
window.LESSONS = window.LESSONS || [];
(function (L) {

L.push({
  id: "p0", part: 0, sec: "Avant-propos", title: "Avant-propos", page: 3, icon: "📘", fig: "parcours",
  body: [
    "Vous avez souhaité déposer une demande d'acquisition de la nationalité française, et vous manifestez ainsi votre volonté de rejoindre la communauté nationale, de respecter ses valeurs et de l'enrichir.",
    "L'assimilation à la communauté française implique une maîtrise de la langue française correspondant au niveau B2 oral et écrit du cadre européen commun de référence pour les langues, une connaissance suffisante de l'histoire, de la culture et de la société françaises, ainsi qu'une adhésion aux principes et valeurs de la République.",
    "Pour constituer votre dossier, vous participerez à un examen civique pour évaluer vos connaissances. Si votre dossier est recevable, vous serez prochainement convié(e) à un entretien en préfecture, en sous-préfecture ou en consulat, afin d'évaluer votre degré d'assimilation à la communauté nationale. Cet entretien sera l'occasion d'échanger sur votre connaissance des droits et devoirs du citoyen. L'entretien sera également l'occasion d'apprécier votre adhésion à ces principes et valeurs, qui s'exprime par leur respect et leur mise en œuvre dans la vie quotidienne, au sein de la famille ou de la société.",
    "Ce livret, sans être exhaustif, illustre le niveau de connaissances attendues de tout(e) candidat(e) à la naturalisation. Vous êtes invité(e) à étudier ce document avant l'examen civique et l'entretien pour préparer au mieux ces échéances."
  ],
  quiz: [
    ["Quel niveau de langue française est exigé pour la naturalisation ?", ["B2 oral et écrit", "A2 oral", "B1 oral et écrit", "C1 écrit"], "Le livret précise : niveau B2 oral et écrit du cadre européen commun de référence pour les langues."],
    ["Que faut-il passer pour constituer son dossier de naturalisation ?", ["Un examen civique", "Un examen de mathématiques", "Un concours administratif", "Un test sportif"], "Vous participerez à un examen civique pour évaluer vos connaissances."],
    ["Où a lieu l'entretien d'assimilation si le dossier est recevable ?", ["En préfecture, en sous-préfecture ou en consulat", "Au tribunal", "À l'Assemblée nationale", "À l'école"], "L'entretien se déroule en préfecture, en sous-préfecture ou en consulat."],
    ["Sur quoi porte l'échange lors de l'entretien ?", ["La connaissance des droits et devoirs du citoyen et l'adhésion aux principes et valeurs", "Uniquement la situation financière", "Le choix d'un parti politique", "La religion du candidat"], "L'entretien porte sur les droits et devoirs du citoyen et l'adhésion aux principes et valeurs de la République."],
    ["Que comprend l'assimilation à la communauté française ?", ["Langue (B2), connaissance de l'histoire, de la culture et de la société, adhésion aux principes et valeurs", "Seulement la langue française", "Seulement l'histoire de France", "Le fait d'avoir un emploi"], "Trois éléments : la langue, les connaissances (histoire, culture, société) et l'adhésion aux principes et valeurs."],
    ["Le livret du citoyen est-il exhaustif ?", ["Non, il illustre le niveau de connaissances attendu", "Oui, il contient tout ce qu'il faut savoir", "Il ne concerne que l'histoire", "Il remplace l'entretien"], "« Ce livret, sans être exhaustif, illustre le niveau de connaissances attendues »."]
  ],
  oral: [
    { q: "Pourquoi souhaitez-vous devenir français(e) et qu'implique l'assimilation ?", a: "Je souhaite rejoindre la communauté nationale, respecter ses valeurs et l'enrichir. L'assimilation implique de maîtriser le français au niveau B2, de connaître l'histoire, la culture et la société françaises et d'adhérer aux principes et valeurs de la République.", k: [["communaute nationale", "rejoindre"], ["valeurs"], ["langue", "francais", "b2"], ["histoire", "culture", "societe"], ["principes", "republique", "adhesion", "adherer"]] },
    { q: "Comment se déroule la procédure de naturalisation décrite dans l'avant-propos ?", a: "Je passe un examen civique pour évaluer mes connaissances, puis si mon dossier est recevable je suis convoqué à un entretien en préfecture, sous-préfecture ou consulat pour évaluer mon assimilation et mon adhésion aux principes et valeurs.", k: [["examen civique", "examen"], ["entretien"], ["prefecture", "consulat", "sous-prefecture"], ["droits", "devoirs"], ["assimilation", "adhesion", "valeurs"]] }
  ]
});

/* ---------------- PARTIE 1 ---------------- */
var S1 = "I. La devise et les symboles de la République";
var S2 = "II. Les principes de la République";

L.push({
  id: "p1-0", part: 1, sec: S1, title: "La devise de la France", page: 6, icon: "🔤", fig: "devise",
  body: [
    "La devise de la France « liberté, égalité, fraternité » consacre les valeurs fondatrices de la République française, repères communs pour le vivre ensemble.",
    "Elle est inscrite sur le fronton des bâtiments publics (préfectures, mairies...)."
  ],
  quiz: [
    ["Quelle est la devise de la France ?", ["Liberté, égalité, fraternité", "Travail, famille, patrie", "Liberté, justice, paix", "Unité, égalité, solidarité"], "La devise est « liberté, égalité, fraternité »."],
    ["Où la devise est-elle inscrite ?", ["Sur le fronton des bâtiments publics (préfectures, mairies…)", "Uniquement sur les pièces de monnaie", "Sur les églises", "Sur les panneaux routiers"], "Elle est inscrite sur le fronton des bâtiments publics."],
    ["Que consacre la devise ?", ["Les valeurs fondatrices de la République, repères communs pour le vivre ensemble", "Les frontières de la France", "La religion officielle", "Les couleurs du drapeau"], "Elle consacre les valeurs fondatrices de la République."]
  ],
  oral: [
    { q: "Quelle est la devise de la République et où la trouve-t-on ?", a: "La devise est « Liberté, égalité, fraternité ». Elle consacre les valeurs fondatrices de la République et est inscrite sur le fronton des bâtiments publics comme les mairies et les préfectures.", k: [["liberte"], ["egalite"], ["fraternite"], ["fronton", "batiments publics", "mairie", "prefecture"], ["valeurs", "vivre ensemble"]] }
  ]
});

L.push({
  id: "p1-1a", part: 1, sec: S1, title: "A. Liberté", page: 6, icon: "🕊️", fig: "liberte",
  body: [
    "Les femmes et les hommes sont libres dans leurs choix, leurs opinions et leur manière de penser, de s'exprimer et de vivre.",
    "La liberté est une valeur fondamentale inscrite dans la Déclaration des droits de l'homme et du citoyen (DDHC) de 1789, qui proclame à son article 4 que « la liberté consiste à pouvoir faire tout ce qui ne nuit pas à autrui ». C'est-à-dire, que l'on peut faire tout ce qui ne gêne pas les autres (et qui est défini par la loi).",
    "Les libertés sont les mêmes pour l'ensemble des citoyens, dans le respect des lois. Elles sont présentées dans la thématique des « droits et devoirs des citoyens ».",
    { note: "Illustration : La Déclaration des droits de l'homme et du citoyen de 1789" }
  ],
  quiz: [
    ["Selon l'article 4 de la DDHC, en quoi consiste la liberté ?", ["Pouvoir faire tout ce qui ne nuit pas à autrui", "Faire tout ce que l'on veut sans limite", "Obéir au gouvernement", "Choisir ses impôts"], "Article 4 : « la liberté consiste à pouvoir faire tout ce qui ne nuit pas à autrui »."],
    ["En quelle année a été adoptée la Déclaration des droits de l'homme et du citoyen ?", ["1789", "1958", "1905", "1848"], "La DDHC date de 1789."],
    ["Quel article de la DDHC définit la liberté ?", ["L'article 4", "L'article 1er", "L'article 10", "L'article 3"], "C'est l'article 4."],
    ["Les libertés sont-elles les mêmes pour tous les citoyens ?", ["Oui, dans le respect des lois", "Non, elles dépendent de l'origine", "Non, elles dépendent de la religion", "Seulement pour les majeurs propriétaires"], "Les libertés sont les mêmes pour l'ensemble des citoyens, dans le respect des lois."]
  ],
  oral: [
    { q: "Que signifie la liberté en France ?", a: "Les femmes et les hommes sont libres dans leurs choix, leurs opinions, leur manière de penser, de s'exprimer et de vivre. Selon l'article 4 de la DDHC de 1789, la liberté consiste à pouvoir faire tout ce qui ne nuit pas à autrui, dans le respect des lois.", k: [["choix", "opinion", "penser", "exprimer", "vivre"], ["ne nuit pas", "nuire", "autrui", "gene pas les autres"], ["1789", "declaration", "ddhc"], ["loi", "lois"]] }
  ]
});

L.push({
  id: "p1-1b", part: 1, sec: S1, title: "B. Égalité", page: 6, icon: "⚖️", fig: "egalite",
  body: [
    "L'égalité est un principe fondamental de la République française (article 1er de la Constitution de 1958).",
    "Tous les citoyens ont les mêmes droits quel que soit leur sexe, leur origine, leur religion, leurs opinions ou leur orientation sexuelle (article 1er de la DDHC).",
    "L'égalité entre les femmes et les hommes est inscrite dans le préambule de la Constitution depuis 1946 et elle s'applique dans tous les domaines : travail, santé, éducation...",
    { h: "La France condamne les discriminations." },
    "Une discrimination est le fait de traiter différemment une personne par rapport à une autre, dans une situation comparable (logement, travail, loisirs...), en raison de son origine, de son sexe, de son orientation sexuelle, de son opinion politique, de son âge, de ses convictions religieuses, de son apparence physique...",
    "Les discriminations sont punies par la loi.",
    { h: "À ce titre, l'État lutte activement contre :" },
    { ul: [
      "Le sexisme : traitement dénigrant envers une autre personne en raison de son sexe ;",
      "Le racisme : discrimination fondée sur l'origine ou l'appartenance ethnique ou raciale d'une personne ;",
      "L'antisémitisme : forme spécifique de racisme et de haine dirigée contre les Juifs, fondée sur des préjugés, des stéréotypes et des discriminations ;",
      "La discrimination sur critère religieux : discrimination fondée sur la religion supposée de la personne ;",
      "La haine et la discrimination anti-LGBT+ : attitudes hostiles à l'égard des personnes en raison de leur orientation sexuelle."
    ] },
    { tip: "Toute décision d'un employeur (embauche, promotion...) doit être fondée sur des raisons professionnelles et non personnelles." }
  ],
  quiz: [
    ["Quel article de la Constitution de 1958 pose le principe d'égalité ?", ["L'article 1er", "L'article 3", "L'article 4", "L'article 10"], "L'égalité est un principe fondamental (article 1er de la Constitution de 1958)."],
    ["Depuis quand l'égalité femmes-hommes est-elle inscrite dans le préambule de la Constitution ?", ["1946", "1789", "1958", "1944"], "Elle est inscrite dans le préambule de la Constitution depuis 1946."],
    ["Qu'est-ce qu'une discrimination ?", ["Traiter différemment une personne, dans une situation comparable, en raison de son origine, sexe, âge, religion…", "Choisir le meilleur candidat pour ses compétences", "Payer des impôts différents selon ses revenus", "Voter pour un parti"], "C'est traiter différemment une personne dans une situation comparable pour un critère comme l'origine, le sexe, l'âge…"],
    ["Les discriminations sont-elles punies par la loi ?", ["Oui", "Non", "Seulement dans le secteur public", "Seulement si la victime est mineure"], "Les discriminations sont punies par la loi."],
    ["Qu'est-ce que le sexisme ?", ["Un traitement dénigrant envers une personne en raison de son sexe", "Une discrimination fondée sur la religion", "Une haine dirigée contre les Juifs", "Une discrimination liée à l'âge"], "Le sexisme : traitement dénigrant envers une autre personne en raison de son sexe."],
    ["Qu'est-ce que l'antisémitisme ?", ["Une forme spécifique de racisme et de haine dirigée contre les Juifs", "Une discrimination liée au sexe", "Une critique d'une religion", "Une opinion politique"], "Forme spécifique de racisme et de haine dirigée contre les Juifs, fondée sur des préjugés et stéréotypes."],
    ["Qu'est-ce que le racisme ?", ["Une discrimination fondée sur l'origine ou l'appartenance ethnique ou raciale", "Un traitement dénigrant lié au sexe", "Une attitude hostile liée à l'orientation sexuelle", "Une discrimination liée au handicap"], "Le racisme : discrimination fondée sur l'origine ou l'appartenance ethnique ou raciale."],
    ["Sur quoi doit être fondée toute décision d'un employeur (embauche, promotion) ?", ["Sur des raisons professionnelles et non personnelles", "Sur la religion du salarié", "Sur l'origine du salarié", "Sur l'âge uniquement"], "Toute décision d'un employeur doit être fondée sur des raisons professionnelles."],
    ["Quelle discrimination est fondée sur la religion supposée d'une personne ?", ["La discrimination sur critère religieux", "Le sexisme", "La diffamation", "Le prosélytisme"], "La discrimination sur critère religieux est fondée sur la religion supposée de la personne."],
    ["Que désigne la haine et la discrimination anti-LGBT+ ?", ["Des attitudes hostiles envers des personnes en raison de leur orientation sexuelle", "Une discrimination liée à l'âge", "Une forme de prosélytisme", "Une discrimination liée au logement"], "Attitudes hostiles à l'égard des personnes en raison de leur orientation sexuelle."]
  ],
  oral: [
    { q: "Qu'est-ce que l'égalité et que fait l'État contre les discriminations ?", a: "Tous les citoyens ont les mêmes droits quel que soit leur sexe, origine, religion, opinions ou orientation sexuelle (article 1er de la Constitution et de la DDHC). L'égalité femmes-hommes est dans le préambule depuis 1946. Les discriminations sont punies par la loi et l'État lutte contre le sexisme, le racisme, l'antisémitisme, les discriminations religieuses et anti-LGBT+.", k: [["memes droits"], ["sexe", "origine", "religion", "orientation"], ["femmes", "hommes", "1946"], ["discrimination", "discriminations"], ["punie", "loi"], ["racisme", "sexisme", "antisemitisme", "lgbt"]] },
    { q: "Donnez un exemple de discrimination.", a: "Une discrimination, c'est traiter différemment une personne dans une situation comparable, par exemple refuser un logement ou un travail en raison de son origine, de son sexe, de son âge, de sa religion ou de son apparence physique.", k: [["traiter differemment", "differemment", "refuser"], ["logement", "travail", "emploi", "loisirs", "embauche"], ["origine", "sexe", "age", "religion", "apparence", "orientation"]] }
  ]
});

L.push({
  id: "p1-1c", part: 1, sec: S1, title: "C. Fraternité", page: 7, icon: "🤝", fig: "fraternite",
  body: [
    "La France est fondée sur la volonté des citoyens de vivre ensemble. Cette volonté se traduit par la fraternité entre tous.",
    "Cette fraternité repose sur la capacité à voir en l'autre un semblable malgré les différences. La fraternité républicaine est donc civique et non basée sur l'origine ou la religion.",
    "La fraternité implique une solidarité entre les individus qui se décline sous différentes formes :",
    { h: "Collective :" },
    "Le principe de solidarité signifie que la Nation assure aux individus une protection, par exemple, la Sécurité sociale.",
    "Remplir ses obligations fiscales est un acte solidaire qui permet de financer les services publics au bénéfice de tous. Le principe de solidarité exige aussi que chaque citoyen français doive participer à la défense de la Nation en cas de nécessité.",
    { h: "Intergénérationnelle :" },
    "Le principe de solidarité se traduit par le soutien entre différentes générations. Par exemple, en cotisant, chaque salarié contribue aux versements des retraites.",
    "La fraternité contribue donc à la réduction des inégalités, notamment sociales.",
    { tip: "L'organisation de collectes au profit d'associations humanitaires ou l'engagement dans une association de quartier constituent d'autres exemples de participation citoyenne mettant en œuvre le principe républicain de solidarité et de fraternité." }
  ],
  quiz: [
    ["Sur quoi repose la fraternité républicaine ?", ["La capacité à voir en l'autre un semblable malgré les différences", "L'appartenance à une même religion", "L'origine commune", "La richesse"], "Elle est civique, et non basée sur l'origine ou la religion."],
    ["Quel est un exemple de solidarité collective ?", ["La Sécurité sociale", "Le prosélytisme", "Le blasphème", "La chasse"], "La Nation assure aux individus une protection, par exemple la Sécurité sociale."],
    ["Pourquoi payer ses impôts est-il un acte solidaire ?", ["Cela finance les services publics au bénéfice de tous", "Cela finance les partis politiques", "Cela finance les religions", "Ce n'est pas un acte solidaire"], "Remplir ses obligations fiscales permet de financer les services publics au bénéfice de tous."],
    ["Quel est un exemple de solidarité intergénérationnelle ?", ["En cotisant, chaque salarié contribue au versement des retraites", "Voter aux élections", "Porter un signe religieux", "Payer une amende"], "En cotisant, chaque salarié contribue aux versements des retraites."],
    ["La fraternité républicaine est-elle basée sur l'origine ou la religion ?", ["Non, elle est civique", "Oui, sur l'origine", "Oui, sur la religion", "Oui, sur les deux"], "La fraternité républicaine est civique et non basée sur l'origine ou la religion."],
    ["À quoi contribue la fraternité ?", ["À la réduction des inégalités, notamment sociales", "À l'augmentation des impôts", "À la séparation des pouvoirs", "À la création de nouvelles régions"], "La fraternité contribue à la réduction des inégalités, notamment sociales."],
    ["Le principe de solidarité exige que chaque citoyen français :", ["Participe à la défense de la Nation en cas de nécessité", "Adhère à un parti politique", "Pratique une religion", "Vive en métropole"], "Le principe de solidarité exige que chaque citoyen participe à la défense de la Nation en cas de nécessité."],
    ["Quel est un exemple de participation citoyenne mettant en œuvre la fraternité ?", ["Organiser une collecte pour une association humanitaire", "Refuser de payer ses impôts", "Ne pas voter", "Dégrader un panneau électoral"], "Collectes humanitaires ou engagement dans une association de quartier."]
  ],
  oral: [
    { q: "Qu'est-ce que la fraternité ? Donnez des exemples.", a: "La fraternité, c'est la volonté de vivre ensemble et de voir en l'autre un semblable malgré les différences. Elle implique la solidarité : collective, comme la Sécurité sociale ou le paiement des impôts qui financent les services publics, et intergénérationnelle, comme les cotisations qui financent les retraites. On peut aussi s'engager dans une association ou organiser une collecte.", k: [["vivre ensemble"], ["semblable", "differences"], ["solidarite"], ["securite sociale", "impots", "fiscal", "services publics"], ["retraite", "generations", "intergenerationnelle", "cotis"], ["association", "collecte", "benevol"]] }
  ]
});

L.push({
  id: "p1-1d", part: 1, sec: S1, title: "D. Les symboles de la France", page: 8, icon: "🐓", fig: "symboles",
  body: [
    "Les symboles de la France sont les suivants :",
    { tip: "On retrouve les symboles sur l'ensemble des sites internet et documents de l'administration." },
    { h: "La fête nationale" },
    "Le 14 juillet 1789, le peuple de Paris a pris la Bastille (une prison royale), ce qui marque le début de la Révolution française. Un an plus tard, le 14 juillet 1790, est célébrée la Fête de la Fédération.",
    "Depuis 1880, le 14 juillet est consacré comme jour de fête nationale pour commémorer ces deux événements.",
    { h: "L'hymne national" },
    "En 1792, l'hymne national français, La Marseillaise, a été écrit par Rouget de Lisle (paroles ci-après). Elle est étudiée par les enfants à l'école primaire.",
    { h: "La langue officielle" },
    "La langue officielle de la République est le français.",
    { h: "Marianne" },
    "Marianne, une femme portant un bonnet phrygien (symbole de la liberté), est devenue le symbole de la République. Elle apparaît sur les documents de l'administration française. Sa statue, placée dans toutes les mairies, rappelle la Révolution française.",
    { h: "Le drapeau tricolore" },
    "Le drapeau tricolore (bleu, blanc, rouge) a aussi été créé pendant la Révolution. Il est devenu le drapeau officiel de la France en 1794, sauf lors de la période de la Restauration (1814-1830 – détaillé dans la partie « histoire, géographie et culture »).",
    { h: "Le coq" },
    "Le coq représente la fierté, le courage et la vigilance. Bien qu'il n'ait pas de statut officiel selon la Constitution, il est utilisé depuis l'antiquité et est largement reconnu comme un symbole national.",
    { note: "Illustrations : Marianne ; le drapeau sur la façade de la préfecture du Finistère." }
  ],
  quiz: [
    ["Que s'est-il passé le 14 juillet 1789 ?", ["La prise de la Bastille par le peuple de Paris", "La Fête de la Fédération", "L'abolition de l'esclavage", "La signature de la Constitution"], "Le 14 juillet 1789, le peuple de Paris a pris la Bastille, une prison royale."],
    ["Quel événement est célébré le 14 juillet 1790 ?", ["La Fête de la Fédération", "La prise de la Bastille", "Le sacre de Napoléon", "La fin de la Première Guerre mondiale"], "Un an plus tard, le 14 juillet 1790, est célébrée la Fête de la Fédération."],
    ["Depuis quand le 14 juillet est-il la fête nationale ?", ["1880", "1789", "1790", "1958"], "Depuis 1880, le 14 juillet est consacré jour de fête nationale."],
    ["Qui a écrit La Marseillaise ?", ["Rouget de Lisle", "Victor Hugo", "Napoléon Bonaparte", "Jean Jaurès"], "La Marseillaise a été écrite par Rouget de Lisle."],
    ["En quelle année La Marseillaise a-t-elle été écrite ?", ["1792", "1789", "1880", "1794"], "En 1792."],
    ["Quelle est la langue officielle de la République ?", ["Le français", "Le français et l'anglais", "Le latin", "Il n'y en a pas"], "La langue officielle de la République est le français."],
    ["Que porte Marianne ?", ["Un bonnet phrygien, symbole de la liberté", "Une couronne", "Un casque", "Un chapeau de paille"], "Marianne porte un bonnet phrygien (symbole de la liberté)."],
    ["Où trouve-t-on la statue de Marianne ?", ["Dans toutes les mairies", "Dans les églises", "Uniquement à l'Élysée", "Dans les écoles privées"], "Sa statue est placée dans toutes les mairies."],
    ["En quelle année le drapeau tricolore est-il devenu le drapeau officiel ?", ["1794", "1789", "1830", "1880"], "Il est devenu le drapeau officiel en 1794."],
    ["Pendant quelle période le drapeau tricolore n'a-t-il pas été utilisé ?", ["La Restauration (1814-1830)", "La Ve République", "Le Premier Empire", "La IIIe République"], "Sauf lors de la Restauration (1814-1830)."],
    ["Que représente le coq ?", ["La fierté, le courage et la vigilance", "La paix", "La richesse", "La liberté religieuse"], "Le coq représente la fierté, le courage et la vigilance."],
    ["Le coq a-t-il un statut officiel dans la Constitution ?", ["Non, mais il est largement reconnu comme symbole national", "Oui, article 2", "Oui, depuis 1880", "Oui, depuis 1958"], "Il n'a pas de statut officiel selon la Constitution."],
    ["Quelles sont les couleurs du drapeau français ?", ["Bleu, blanc, rouge", "Bleu, blanc, vert", "Rouge, blanc, noir", "Bleu, jaune, rouge"], "Le drapeau tricolore est bleu, blanc, rouge."],
    ["Où retrouve-t-on les symboles de la France ?", ["Sur l'ensemble des sites internet et documents de l'administration", "Uniquement sur les monuments", "Seulement à Paris", "Sur les billets de banque uniquement"], "On les retrouve sur l'ensemble des sites internet et documents de l'administration."],
    ["Quelle était la Bastille ?", ["Une prison royale", "Un palais présidentiel", "Une église", "Une école"], "La Bastille était une prison royale."]
  ],
  oral: [
    { q: "Citez les symboles de la République française.", a: "Les symboles sont la fête nationale du 14 juillet, l'hymne national La Marseillaise, la langue officielle qui est le français, Marianne avec son bonnet phrygien, le drapeau tricolore bleu, blanc, rouge et le coq, symbole non officiel. La devise est Liberté, égalité, fraternité.", k: [["14 juillet", "fete nationale"], ["marseillaise", "hymne"], ["marianne"], ["drapeau", "tricolore", "bleu blanc rouge"], ["coq"], ["francais", "langue"]] },
    { q: "Pourquoi le 14 juillet est-il la fête nationale ?", a: "Le 14 juillet 1789 le peuple de Paris a pris la Bastille, une prison royale, début de la Révolution française. Le 14 juillet 1790 a été célébrée la Fête de la Fédération. Depuis 1880, le 14 juillet commémore ces deux événements.", k: [["bastille"], ["1789"], ["revolution"], ["federation", "1790"], ["1880"]] },
    { q: "Que savez-vous de La Marseillaise ?", a: "C'est l'hymne national, écrit en 1792 par Rouget de Lisle. Elle est étudiée par les enfants à l'école primaire. Le refrain commence par « Aux armes, citoyens, formez vos bataillons ».", k: [["hymne"], ["rouget de lisle", "rouget"], ["1792"], ["ecole", "aux armes", "allons enfants"]] }
  ]
});

L.push({
  id: "p1-1e", part: 1, sec: S1, title: "La Marseillaise (paroles)", page: 9, icon: "🎵", fig: "marseillaise", lyrics: true,
  body: [
    { h: "Hymne national – La Marseillaise, composée par Rouget de Lisle en 1792" },
    { h: "Couplet 1" },
    { verse: "Allons enfants de la Patrie,\nLe jour de gloire est arrivé !\nContre nous de la tyrannie,\nL'étendard sanglant est levé, (bis)\nEntendez-vous dans les campagnes\nMugir ces féroces soldats ?\nIls viennent jusque dans vos bras\nÉgorger vos fils, vos compagnes !" },
    { h: "Refrain" },
    { verse: "Aux armes, citoyens,\nFormez vos bataillons,\nMarchons, marchons !\nQu'un sang impur\nAbreuve nos sillons !" },
    { h: "Couplet 2" },
    { verse: "Que veut cette horde d'esclaves,\nDe traîtres, de rois conjurés ?\nPour qui ces ignobles entraves,\nCes fers dès longtemps préparés ? (bis)\nFrançais, pour nous, ah ! quel outrage\nQuels transports il doit exciter !\nC'est nous qu'on ose méditer\nDe rendre à l'antique esclavage !" },
    { h: "Couplet 3" },
    { verse: "Quoi ! des cohortes étrangères\nFeraient la loi dans nos foyers !\nQuoi ! ces phalanges mercenaires\nTerrasseraient nos fiers guerriers ! (bis)\nGrand Dieu ! par des mains enchaînées\nNos fronts sous le joug se ploieraient\nDe vils despotes deviendraient\nLes maîtres de nos destinées !" },
    { h: "Couplet 4" },
    { verse: "Tremblez, tyrans et vous perfides\nL'opprobre de tous les partis,\nTremblez ! vos projets parricides\nVont enfin recevoir leurs prix ! (bis)\nTout est soldat pour vous combattre,\nS'ils tombent, nos jeunes héros,\nLa terre en produit de nouveaux,\nContre vous tout prêts à se battre !" },
    { h: "Couplet 5" },
    { verse: "Français, en guerriers magnanimes,\nPortez ou retenez vos coups !\nÉpargnez ces tristes victimes,\nÀ regret s'armant contre nous. (bis)\nMais ces despotes sanguinaires,\nMais ces complices de Bouillé,\nTous ces tigres qui, sans pitié,\nDéchirent le sein de leur mère !" },
    { h: "Couplet 6" },
    { verse: "Amour sacré de la Patrie,\nConduis, soutiens nos bras vengeurs\nLiberté, Liberté chérie,\nCombats avec tes défenseurs ! (bis)\nSous nos drapeaux que la victoire\nAccoure à tes mâles accents,\nQue tes ennemis expirants\nVoient ton triomphe et notre gloire !" },
    { h: "Couplet 7" },
    { verse: "Nous entrerons dans la carrière\nQuand nos aînés n'y seront plus,\nNous y trouverons leur poussière,\nEt la trace de leurs vertus, (bis)\nBien moins jaloux de leur survivre,\nQue de partager leur cercueil,\nNous aurons le sublime orgueil,\nDe les venger ou de les suivre." },
    { note: "Affiche « Liberté · Égalité · Fraternité » – Pour l'École de la confiance." }
  ],
  quiz: [
    ["Quel est le premier vers de La Marseillaise ?", ["Allons enfants de la Patrie", "Aux armes, citoyens", "Amour sacré de la Patrie", "Liberté, Liberté chérie"], "Couplet 1 : « Allons enfants de la Patrie, Le jour de gloire est arrivé ! »"],
    ["Complétez le refrain : « Aux armes, citoyens, … »", ["Formez vos bataillons", "Le jour de gloire est arrivé", "Combats avec tes défenseurs", "Tremblez, tyrans"], "« Aux armes, citoyens, Formez vos bataillons, Marchons, marchons ! »"],
    ["Combien de couplets compte La Marseillaise dans le livret ?", ["7", "3", "5", "10"], "Le livret présente 7 couplets et le refrain."],
    ["Quel couplet commence par « Amour sacré de la Patrie » ?", ["Le couplet 6", "Le couplet 1", "Le couplet 3", "Le couplet 7"], "Le couplet 6."],
    ["« Le jour de gloire est … »", ["arrivé", "passé", "venu", "proche"], "« Le jour de gloire est arrivé ! »"]
  ],
  oral: [
    { q: "Récitez le premier couplet et le refrain de La Marseillaise.", a: "Allons enfants de la Patrie, le jour de gloire est arrivé ! Contre nous de la tyrannie, l'étendard sanglant est levé. Entendez-vous dans les campagnes mugir ces féroces soldats ? Ils viennent jusque dans vos bras égorger vos fils, vos compagnes ! Aux armes, citoyens, formez vos bataillons, marchons, marchons ! Qu'un sang impur abreuve nos sillons !", k: [["allons enfants"], ["jour de gloire"], ["tyrannie"], ["etendard sanglant"], ["campagnes"], ["feroces soldats"], ["aux armes"], ["bataillons"], ["marchons"], ["sang impur"], ["sillons"]] }
  ]
});

L.push({
  id: "p1-2", part: 1, sec: S2, title: "Les principes de la République", page: 10, icon: "📜", fig: "principes",
  body: [
    "Les principes de la République sont définis à l'article 1er de la Constitution du 4 octobre 1958 qui précise que « La France est une République indivisible, laïque, démocratique et sociale ».",
    "La Constitution est un acte fondateur d'un État. C'est un ensemble de règles fondamentales qui définissent comment le pays est organisé et dirigé.",
    "Dans un État de droit, la Constitution se situe tout en haut de la hiérarchie des normes, c'est-à-dire qu'elle est au-dessus de toutes les lois.",
    "En France, elle fixe les droits et libertés des citoyens, explique comment les pouvoirs (le gouvernement, le Parlement et les tribunaux) sont partagés et encadre leur fonctionnement."
  ],
  quiz: [
    ["Selon l'article 1er de la Constitution, la France est une République :", ["Indivisible, laïque, démocratique et sociale", "Fédérale, religieuse et libérale", "Unie, chrétienne et sociale", "Démocratique et monarchique"], "« La France est une République indivisible, laïque, démocratique et sociale »."],
    ["Quelle est la date de la Constitution actuelle ?", ["4 octobre 1958", "14 juillet 1789", "9 décembre 1905", "8 mai 1945"], "La Constitution du 4 octobre 1958."],
    ["Où se situe la Constitution dans la hiérarchie des normes ?", ["Tout en haut, au-dessus de toutes les lois", "En dessous des lois", "Au même niveau que les décrets", "Elle n'a pas de place"], "Elle est au-dessus de toutes les lois."],
    ["Qu'est-ce que la Constitution ?", ["L'acte fondateur d'un État : un ensemble de règles fondamentales qui définissent comment le pays est organisé et dirigé", "Un code de la route", "Un traité européen", "Un règlement intérieur d'entreprise"], "C'est un ensemble de règles fondamentales qui définissent comment le pays est organisé et dirigé."],
    ["Entre quels pouvoirs la Constitution explique-t-elle le partage ?", ["Le gouvernement, le Parlement et les tribunaux", "Le maire, le préfet et le curé", "Les régions et les départements", "Les syndicats et les patrons"], "Elle explique comment les pouvoirs (gouvernement, Parlement, tribunaux) sont partagés."]
  ],
  oral: [
    { q: "Quels sont les principes de la République ?", a: "Selon l'article 1er de la Constitution du 4 octobre 1958, la France est une République indivisible, laïque, démocratique et sociale.", k: [["indivisible"], ["laique"], ["democratique"], ["sociale"], ["1958", "constitution", "article 1"]] },
    { q: "Qu'est-ce que la Constitution ?", a: "C'est l'acte fondateur de l'État, un ensemble de règles fondamentales qui définissent comment le pays est organisé et dirigé. Elle est tout en haut de la hiérarchie des normes, au-dessus des lois. Elle fixe les droits et libertés et le partage des pouvoirs entre le gouvernement, le Parlement et les tribunaux.", k: [["regles fondamentales", "acte fondateur"], ["organise", "dirige"], ["hierarchie", "au-dessus", "dessus des lois"], ["droits", "libertes"], ["pouvoirs", "gouvernement", "parlement", "tribunaux"]] }
  ]
});

L.push({
  id: "p1-2a", part: 1, sec: S2, title: "A. Une République indivisible", page: 10, icon: "🧩", fig: "indivisible",
  body: [
    "Aucun individu ou groupe ne peut décider à la place de l'ensemble des Français. Les décisions sont prises par les représentants élus par le peuple ou par le peuple lui-même lors de référendums.",
    "Cela signifie que tous les Français, partout dans le pays, métropole et outre-mer, sont soumis aux mêmes lois et ont les mêmes droits et devoirs. C'est ce qu'on appelle l'unité de la République.",
    "De plus, la France a une seule langue officielle qui est le français."
  ],
  quiz: [
    ["Que signifie « République indivisible » ?", ["Tous les Français, en métropole et outre-mer, sont soumis aux mêmes lois et ont les mêmes droits et devoirs", "La France ne peut pas avoir de régions", "Chaque région fait ses propres lois", "Un seul parti politique existe"], "C'est l'unité de la République."],
    ["Qui prend les décisions dans une République indivisible ?", ["Les représentants élus par le peuple ou le peuple lui-même par référendum", "Un groupe religieux", "Un individu désigné", "Les entreprises"], "Aucun individu ou groupe ne peut décider à la place de l'ensemble des Français."],
    ["Comment s'appelle le fait que tous les Français ont les mêmes lois partout ?", ["L'unité de la République", "La décentralisation", "La laïcité", "La fraternité"], "C'est ce qu'on appelle l'unité de la République."],
    ["Combien la France a-t-elle de langues officielles ?", ["Une seule : le français", "Deux", "Trois", "Aucune"], "La France a une seule langue officielle, le français."]
  ],
  oral: [
    { q: "Que signifie que la République est indivisible ?", a: "Aucun individu ou groupe ne peut décider à la place de l'ensemble des Français. Les décisions sont prises par les représentants élus ou par le peuple par référendum. Tous les Français, en métropole et en outre-mer, ont les mêmes lois, droits et devoirs : c'est l'unité de la République. Il y a une seule langue officielle, le français.", k: [["aucun individu", "aucun groupe", "place de l'ensemble"], ["elus", "representants", "referendum"], ["memes lois", "memes droits"], ["metropole", "outre-mer", "partout"], ["unite"], ["francais", "langue"]] }
  ]
});

L.push({
  id: "p1-2b", part: 1, sec: S2, title: "B. Une République laïque", page: 10, icon: "☯️", fig: "laicite",
  body: [
    "La laïcité est un principe essentiel de la République, de valeur constitutionnelle et est officiellement célébrée en France le 9 décembre.",
    "La laïcité garantit la liberté de conscience pour tous, c'est-à-dire que chaque personne est libre d'avoir ou de ne pas avoir de religion, d'en changer (droit de se convertir) ou de ne plus en avoir.",
    "Elle garantit la liberté de manifester ses croyances ou convictions et de pratiquer sa religion dans les limites du respect de l'ordre public comme cela est mentionné dans l'article 10 de la Déclaration des droits de l'homme et du citoyen de 1789 (DDHC – voir à la fin du livret).",
    "La laïcité garantit le libre exercice des cultes et le respect de toutes les croyances. Elle impose la neutralité de l'État.",
    { tip: "Une personne est dite « athée » lorsqu'elle ne croit en aucune religion et « agnostique » lorsqu'elle est sceptique vis-à-vis de la religion." },
    "Afin de mieux comprendre ce concept important de laïcité, vous trouverez ci-après des précisions sur ses modalités d'application dans différents domaines."
  ],
  quiz: [
    ["Quel jour la laïcité est-elle officiellement célébrée en France ?", ["Le 9 décembre", "Le 14 juillet", "Le 1er mai", "Le 11 novembre"], "La laïcité est officiellement célébrée le 9 décembre."],
    ["Que garantit la laïcité ?", ["La liberté de conscience : avoir ou ne pas avoir de religion, en changer ou ne plus en avoir", "L'obligation d'avoir une religion", "Une religion d'État", "L'interdiction des religions"], "Chaque personne est libre d'avoir ou non une religion, d'en changer ou de ne plus en avoir."],
    ["Quel article de la DDHC est cité pour la liberté de manifester ses croyances ?", ["L'article 10", "L'article 1er", "L'article 4", "L'article 17"], "L'article 10 de la DDHC."],
    ["Dans quelle limite peut-on pratiquer sa religion ?", ["Dans le respect de l'ordre public", "Sans aucune limite", "Uniquement chez soi", "Seulement le dimanche"], "Dans les limites du respect de l'ordre public."],
    ["Comment appelle-t-on une personne qui ne croit en aucune religion ?", ["Athée", "Agnostique", "Laïque", "Prosélyte"], "Une personne athée ne croit en aucune religion."],
    ["Comment appelle-t-on une personne sceptique vis-à-vis de la religion ?", ["Agnostique", "Athée", "Croyante", "Laïque"], "Agnostique : sceptique vis-à-vis de la religion."],
    ["La laïcité est-elle un principe de valeur constitutionnelle ?", ["Oui", "Non", "Seulement en Alsace", "Seulement à l'école"], "C'est un principe essentiel de la République, de valeur constitutionnelle."],
    ["Le droit de changer de religion s'appelle :", ["Le droit de se convertir", "Le blasphème", "Le prosélytisme", "La neutralité"], "Droit de se convertir."]
  ],
  oral: [
    { q: "Qu'est-ce que la laïcité ?", a: "La laïcité est un principe constitutionnel, célébré le 9 décembre. Elle garantit la liberté de conscience : chacun est libre d'avoir une religion, de ne pas en avoir, d'en changer ou de ne plus en avoir. Elle garantit le libre exercice des cultes dans le respect de l'ordre public, le respect de toutes les croyances, et impose la neutralité de l'État. L'État et les religions sont séparés depuis la loi de 1905.", k: [["liberte de conscience", "conscience"], ["avoir ou ne pas avoir", "pas de religion", "changer", "convertir"], ["ordre public"], ["neutralite", "neutre"], ["separation", "1905", "separes"], ["9 decembre", "constitution"]] }
  ]
});

L.push({
  id: "p1-2b1", part: 1, sec: S2, title: "1. La neutralité de l'État", page: 11, icon: "🏛️", fig: "neutralite",
  body: [
    "Le principe de laïcité implique que l'État et les organisations religieuses sont séparés (loi de 1905 sur la séparation des Églises et de l'État). Il impose également que la loi est la même pour tout le monde, quelles que soient sa religion ou ses convictions.",
    "Par conséquent, l'État ne soutient aucune organisation religieuse, les considère toutes de la même manière et n'est pas impliqué dans leur fonctionnement interne. L'État n'a, par exemple, pas le droit de financer la construction d'un édifice religieux, ni de payer un personnel religieux. Cependant, il y a quelques exceptions, comme en Alsace et en Moselle, où l'État, en raison de l'Histoire, a des accords spéciaux avec certaines religions.",
    { tip: "L'État a la possibilité de financer la restauration d'un monument religieux classé au patrimoine." },
    "L'État, les collectivités territoriales et les services publics sont neutres vis-à-vis des religions.",
    "La République française garantit à tous les citoyens d'être traités de la même manière par l'administration et les services publics, quelles que soient leur religion ou leurs convictions. C'est ce que l'on appelle la neutralité de l'État."
  ],
  quiz: [
    ["Quelle loi a séparé les Églises et l'État ?", ["La loi de 1905", "La loi de 1789", "La loi de 1958", "La loi de 2004"], "Loi de 1905 sur la séparation des Églises et de l'État."],
    ["L'État peut-il financer la construction d'un édifice religieux ?", ["Non (sauf exceptions comme en Alsace-Moselle)", "Oui, toujours", "Oui, si la religion est majoritaire", "Oui, avec l'accord du maire"], "L'État n'a pas le droit de financer la construction d'un édifice religieux ni de payer un personnel religieux."],
    ["Dans quels territoires l'État a-t-il des accords spéciaux avec certaines religions ?", ["L'Alsace et la Moselle", "La Bretagne et la Normandie", "La Corse", "L'Île-de-France"], "En raison de l'Histoire, en Alsace et en Moselle."],
    ["L'État peut-il financer la restauration d'un monument religieux classé au patrimoine ?", ["Oui", "Non, jamais", "Seulement s'il s'agit d'une cathédrale", "Seulement en Alsace"], "L'État a la possibilité de financer la restauration d'un monument religieux classé."],
    ["Qu'est-ce que la neutralité de l'État ?", ["La garantie que tous les citoyens sont traités de la même manière par l'administration, quelle que soit leur religion", "L'interdiction de toute religion", "Le soutien de l'État à une religion", "Le refus de l'État de faire des lois"], "Tous traités de la même manière par l'administration et les services publics."],
    ["Qui doit être neutre vis-à-vis des religions ?", ["L'État, les collectivités territoriales et les services publics", "Tous les citoyens dans la rue", "Les salariés du privé uniquement", "Les associations religieuses"], "L'État, les collectivités territoriales et les services publics sont neutres."]
  ],
  oral: [
    { q: "Expliquez la neutralité de l'État.", a: "Depuis la loi de 1905, l'État et les religions sont séparés. L'État ne soutient aucune religion, les traite toutes de la même manière et ne finance ni la construction d'édifices religieux ni le personnel religieux, sauf exceptions en Alsace-Moselle. Il peut financer la restauration d'un monument classé. L'administration et les services publics traitent tout le monde de la même façon, quelle que soit sa religion.", k: [["1905", "separation"], ["aucune", "ne soutient", "meme maniere"], ["financer", "construction", "edifice"], ["alsace", "moselle"], ["services publics", "administration"], ["meme maniere", "traites"]] }
  ]
});

L.push({
  id: "p1-2b2", part: 1, sec: S2, title: "2. Le prosélytisme", page: 11, icon: "📢", fig: "proselytisme",
  body: [
    "Le prosélytisme religieux est le fait de vouloir convaincre quelqu'un d'adopter sa religion ou ses idées religieuses.",
    "En France, cela est autorisé, à condition de ne pas forcer quelqu'un à croire en une religion contre son gré, en utilisant la violence, la menace ou la pression.",
    "Il est par ailleurs interdit de faire du prosélytisme dans les services publics, en application du principe de neutralité de l'État.",
    { tip: "Il est possible de distribuer des tracts sur une religion dans la rue, tant que cela ne trouble pas l'ordre public." }
  ],
  quiz: [
    ["Qu'est-ce que le prosélytisme religieux ?", ["Vouloir convaincre quelqu'un d'adopter sa religion ou ses idées religieuses", "Insulter une religion", "Changer de religion", "Ne croire en aucune religion"], "C'est le fait de vouloir convaincre quelqu'un d'adopter sa religion."],
    ["Le prosélytisme est-il autorisé en France ?", ["Oui, sans forcer par la violence, la menace ou la pression", "Non, jamais", "Oui, partout y compris dans les services publics", "Seulement le dimanche"], "Autorisé à condition de ne pas forcer quelqu'un contre son gré."],
    ["Où le prosélytisme est-il interdit ?", ["Dans les services publics", "Dans la rue", "Chez soi", "Dans un lieu de culte"], "Interdit dans les services publics, en application de la neutralité de l'État."],
    ["Peut-on distribuer des tracts religieux dans la rue ?", ["Oui, tant que cela ne trouble pas l'ordre public", "Non, c'est interdit", "Seulement avec un permis du maire", "Seulement pendant les fêtes religieuses"], "C'est possible tant que cela ne trouble pas l'ordre public."]
  ],
  oral: [
    { q: "Le prosélytisme est-il autorisé en France ?", a: "Le prosélytisme, c'est vouloir convaincre quelqu'un d'adopter sa religion. Il est autorisé à condition de ne pas forcer par la violence, la menace ou la pression. On peut distribuer des tracts dans la rue sans troubler l'ordre public, mais il est interdit dans les services publics.", k: [["convaincre", "adopter"], ["autorise"], ["violence", "menace", "pression", "forcer"], ["services publics", "interdit"], ["ordre public", "tracts", "rue"]] }
  ]
});

L.push({
  id: "p1-2b3", part: 1, sec: S2, title: "3. Le blasphème", page: 11, icon: "🗯️", fig: "blaspheme",
  body: [
    "Le blasphème est une parole ou un discours qui insulte la divinité, la religion ou ce qui est considéré comme respectable ou sacré.",
    "En France, ce n'est pas un délit. Chacun a le droit de critiquer ou de se moquer d'une religion, et de s'exprimer librement, y compris à travers la caricature.",
    "Personne ne peut être puni pour avoir critiqué une religion ou insulté une divinité et chacun peut donc exprimer son avis. C'est la liberté d'expression.",
    "La liberté d'expression connaît des limites, mais celles-ci ne concernent pas le blasphème. Ces limites concernent :",
    { ul: [
      "La diffamation (dire des choses fausses sur quelqu'un pour lui nuire) et les injures publiques,",
      "L'encouragement à commettre certains crimes ou délits contre une religion,",
      "L'incitation à la haine raciale, ethnique ou religieuse,",
      "L'utilisation de la religion pour justifier des crimes de guerre ou du terrorisme,",
      "L'incitation à discriminer,",
      "La remise en cause de crimes contre l'humanité, dont le négationnisme (nier l'existence de la Shoah)."
    ] }
  ],
  quiz: [
    ["Le blasphème est-il un délit en France ?", ["Non", "Oui", "Seulement contre certaines religions", "Seulement en public"], "En France, le blasphème n'est pas un délit."],
    ["Qu'est-ce que le blasphème ?", ["Une parole ou un discours qui insulte la divinité, la religion ou ce qui est sacré", "Le fait de changer de religion", "Le fait de convaincre quelqu'un", "Une fête religieuse"], "Parole ou discours qui insulte la divinité, la religion ou le sacré."],
    ["Peut-on caricaturer une religion en France ?", ["Oui, c'est la liberté d'expression", "Non, c'est puni", "Seulement avec autorisation", "Seulement sa propre religion"], "Chacun peut critiquer ou se moquer d'une religion, y compris par la caricature."],
    ["Laquelle de ces situations est une limite à la liberté d'expression ?", ["L'incitation à la haine raciale, ethnique ou religieuse", "Le blasphème", "La critique d'une religion", "La caricature"], "Les limites ne concernent pas le blasphème, mais l'incitation à la haine, la diffamation…"],
    ["Qu'est-ce que la diffamation ?", ["Dire des choses fausses sur quelqu'un pour lui nuire", "Critiquer une religion", "Faire une caricature", "Changer de religion"], "La diffamation : dire des choses fausses sur quelqu'un pour lui nuire."],
    ["Qu'est-ce que le négationnisme ?", ["Nier l'existence de la Shoah (crime contre l'humanité)", "Refuser de voter", "Critiquer le gouvernement", "Être athée"], "La remise en cause de crimes contre l'humanité, dont le négationnisme (nier l'existence de la Shoah)."],
    ["Utiliser la religion pour justifier le terrorisme est-il protégé par la liberté d'expression ?", ["Non, c'est une limite à la liberté d'expression", "Oui", "Oui, si c'est un avis personnel", "Seulement sur internet"], "C'est une des limites de la liberté d'expression."]
  ],
  oral: [
    { q: "Le blasphème est-il autorisé ? Quelles sont les limites de la liberté d'expression ?", a: "Le blasphème n'est pas un délit en France : chacun peut critiquer ou se moquer d'une religion, y compris par la caricature. C'est la liberté d'expression. Ses limites sont la diffamation et les injures publiques, l'incitation à la haine raciale ou religieuse, l'encouragement aux crimes contre une religion, la justification du terrorisme par la religion, l'incitation à discriminer et le négationnisme.", k: [["pas un delit", "autorise", "n'est pas puni"], ["caricature", "critiquer", "moquer"], ["liberte d'expression"], ["diffamation", "injure"], ["haine"], ["terrorisme", "crimes de guerre"], ["negationnisme", "shoah", "humanite"], ["discriminer"]] }
  ]
});

L.push({
  id: "p1-2b4", part: 1, sec: S2, title: "4. La laïcité dans différents espaces", page: 12, icon: "🗺️", fig: "espaces",
  body: [
    "Selon les lieux, différentes règles s'appliquent afin de respecter et faire vivre la laïcité.",
    { h: "a) La laïcité dans l'espace public" },
    "En France, toute personne a le droit de montrer sa religion dans l'espace public : rues, parcs et jardins publics, marchés, transports...",
    "Cela signifie qu'une personne peut porter des signes religieux (voile, kippa, croix, turban...), participer à des célébrations ou rassemblements religieux ou encore, exprimer ses convictions religieuses.",
    "Cependant, le respect de l'ordre public est indispensable. Une manifestation religieuse peut être soumise à autorisation, encadrée ou interdite pour éviter des troubles à l'ordre public (exemple : prières de rue).",
    { tip: "La loi du 11 octobre 2010 interdit la dissimulation du visage dans l'espace public (cagoule, masque, voile intégral...). Cette loi vise à protéger l'ordre public." },
    { h: "b) La laïcité dans les services publics" },
    "Les personnes qui travaillent dans les services publics, comme les hôpitaux, les écoles ou les mairies, doivent rester neutres et ne pas montrer leurs opinions ou croyances personnelles pendant leur travail.",
    "C'est l'une des conditions pour un traitement équitable des usagers.",
    "Cette neutralité se traduit aussi dans les bâtiments des services publics. Aucun signe ou emblème religieux, politique ou philosophique ne doit être exposé dans les bureaux, aux guichets ou encore dans les espaces communs.",
    "La neutralité ne s'impose pas aux personnes qui se rendent dans un service public en tant qu'usagers. Elles peuvent donc porter un signe d'appartenance religieuse au sein d'un service public, à condition de respecter les règles de fonctionnement du service.",
    "Il n'est pas possible en revanche d'exiger une adaptation du service public au nom d'une religion.",
    { h: "c) La laïcité sur le lieu de travail" },
    "La laïcité ne s'applique pas de la même manière aux personnes qui travaillent dans les services publics (les fonctionnaires et agents publics) et à celles qui travaillent dans les entreprises privées (les salariés).",
    "Pour garantir la neutralité de l'État, les agents publics ne peuvent pas montrer leur religion ou leurs opinons au travail. Ils ne peuvent pas porter de signes religieux ou pratiquer leur religion au travail.",
    "Les salariés des entreprises privées ont le droit d'exprimer leurs opinions religieuses, y compris en portant des tenues ou des signes religieux, sauf si cela perturbe le bon fonctionnement de l'entreprise ou pour des raisons de sécurité. L'employeur peut ainsi imposer, dans le cadre du règlement intérieur, des limites à la liberté de manifester son appartenance religieuse si celles-ci sont justifiées par la nature des tâches confiées au salarié.",
    { tip: "Un salarié ou un agent public peut solliciter une autorisation d'absence de son employeur pour une fête religieuse. L'employeur peut refuser l'autorisation à condition que cela ne soit pas discriminatoire. La décision pourra notamment être motivée par le règlement intérieur ou des nécessités de service." },
    { h: "d) La laïcité au sein des établissements scolaires publics" },
    "Les établissements scolaires publics et les personnels de l'Éducation nationale sont neutres vis-à-vis des religions. L'application du principe de laïcité à l'école vise à garantir la liberté de conscience des élèves, en leur permettant de penser librement, de se construire eux-mêmes leurs opinions, à l'abri des pressions et des influences.",
    "L'ensemble des règles permettant de garantir l'application de la laïcité dans les écoles est listé dans la Charte de la laïcité à l'École.",
    "Elle s'adresse à l'ensemble des personnels de l'établissement (professeurs, animateurs périscolaires...), aux élèves ainsi qu'aux parents d'élèves.",
    "Parmi ces règles, comme le prévoit la loi du 15 mars 2004, il est interdit de porter un signe ou un vêtement qui montre sa religion de manière ostensible, c'est-à-dire que l'on peut voir immédiatement. Les signes discrets sont autorisés.",
    "Il n'est également pas possible de refuser, en raison de sa religion, une règle de fonctionnement ou un enseignement du programme scolaire."
  ],
  quiz: [
    ["Peut-on porter un signe religieux dans la rue en France ?", ["Oui, dans l'espace public c'est un droit", "Non, c'est interdit", "Seulement le week-end", "Seulement avec autorisation"], "Toute personne a le droit de montrer sa religion dans l'espace public."],
    ["Quelle loi interdit la dissimulation du visage dans l'espace public ?", ["La loi du 11 octobre 2010", "La loi du 15 mars 2004", "La loi de 1905", "La loi de 1958"], "Loi du 11 octobre 2010 (cagoule, masque, voile intégral…)."],
    ["Pourquoi une manifestation religieuse peut-elle être interdite ?", ["Pour éviter des troubles à l'ordre public (ex. prières de rue)", "Parce que la religion est interdite", "Parce qu'elle a lieu un dimanche", "Elle ne peut jamais l'être"], "Elle peut être soumise à autorisation, encadrée ou interdite pour éviter des troubles à l'ordre public."],
    ["Un agent d'une mairie peut-il porter un signe religieux pendant son travail ?", ["Non, les agents publics doivent rester neutres", "Oui, librement", "Oui, s'il est discret", "Seulement le vendredi"], "Les agents publics ne peuvent pas porter de signes religieux au travail."],
    ["Un usager d'un service public peut-il porter un signe religieux ?", ["Oui, en respectant les règles de fonctionnement du service", "Non, jamais", "Seulement à l'hôpital", "Seulement à la mairie"], "La neutralité ne s'impose pas aux usagers."],
    ["Un usager peut-il exiger une adaptation du service public au nom de sa religion ?", ["Non", "Oui", "Oui, à l'hôpital", "Oui, à la cantine"], "Il n'est pas possible d'exiger une adaptation du service public au nom d'une religion."],
    ["Un salarié d'une entreprise privée peut-il porter un signe religieux ?", ["Oui, sauf si cela perturbe le fonctionnement de l'entreprise ou pour des raisons de sécurité", "Non, jamais", "Oui, sans aucune limite", "Seulement s'il est cadre"], "Les salariés du privé peuvent exprimer leur religion, avec des limites justifiées."],
    ["Où l'employeur privé peut-il fixer des limites à la manifestation religieuse ?", ["Dans le règlement intérieur, si c'est justifié par la nature des tâches", "Dans le contrat de mariage", "Il ne peut jamais", "Par un simple message oral"], "Dans le cadre du règlement intérieur, si justifié par la nature des tâches."],
    ["Un employeur peut-il refuser une absence pour une fête religieuse ?", ["Oui, à condition que ce ne soit pas discriminatoire", "Non, jamais", "Oui, sans justification", "Seulement dans le public"], "Il peut refuser si ce n'est pas discriminatoire (règlement intérieur, nécessités de service)."],
    ["Quelle loi interdit les signes religieux ostensibles à l'école publique ?", ["La loi du 15 mars 2004", "La loi du 11 octobre 2010", "La loi de 1905", "La loi de 1881"], "Loi du 15 mars 2004."],
    ["Les signes religieux discrets sont-ils autorisés à l'école publique ?", ["Oui", "Non", "Seulement pour les professeurs", "Seulement au lycée"], "Les signes discrets sont autorisés."],
    ["À qui s'adresse la Charte de la laïcité à l'École ?", ["Aux personnels, aux élèves et aux parents d'élèves", "Seulement aux professeurs", "Seulement aux élèves", "Aux maires"], "Elle s'adresse à l'ensemble des personnels, aux élèves et aux parents."],
    ["Un élève peut-il refuser un cours du programme pour raison religieuse ?", ["Non", "Oui", "Oui, avec un mot des parents", "Oui, au lycée"], "Il n'est pas possible de refuser un enseignement du programme pour raison religieuse."],
    ["Que signifie « ostensible » ?", ["Que l'on peut voir immédiatement", "Qui est caché", "Qui est discret", "Qui est interdit partout"], "Ostensible : que l'on peut voir immédiatement."],
    ["Quel est le but de la laïcité à l'école ?", ["Garantir la liberté de conscience des élèves, à l'abri des pressions et influences", "Enseigner une religion", "Interdire les religions", "Choisir la religion des élèves"], "Permettre aux élèves de penser librement et de se construire leurs opinions."],
    ["Peut-on exposer un emblème religieux à un guichet de mairie ?", ["Non, aucun signe religieux, politique ou philosophique", "Oui, s'il est petit", "Oui, pendant les fêtes", "Oui, si le maire l'accepte"], "Aucun signe ou emblème ne doit être exposé dans les bureaux, guichets ou espaces communs."]
  ],
  oral: [
    { q: "Une infirmière d'un hôpital public peut-elle porter un voile pendant son travail ? Et une patiente ?", a: "Non, l'infirmière est agent public : elle doit rester neutre et ne peut pas montrer sa religion pendant son travail. La patiente est une usagère : la neutralité ne s'impose pas à elle, elle peut porter un signe religieux en respectant les règles de fonctionnement du service, mais elle ne peut pas exiger une adaptation du service au nom de sa religion.", k: [["non", "ne peut pas"], ["agent public", "neutre", "neutralite", "fonctionnaire"], ["usager", "usagere", "patiente"], ["peut porter", "oui", "autorise"], ["regles de fonctionnement", "exiger", "adaptation"]] },
    { q: "Quelles sont les règles de la laïcité à l'école publique ?", a: "L'école publique et ses personnels sont neutres. La laïcité garantit la liberté de conscience des élèves à l'abri des pressions. Les règles figurent dans la Charte de la laïcité à l'École. La loi du 15 mars 2004 interdit les signes religieux ostensibles ; les signes discrets sont autorisés. On ne peut pas refuser un enseignement pour raison religieuse.", k: [["neutre", "neutralite"], ["liberte de conscience", "pressions", "penser librement"], ["charte"], ["2004"], ["ostensible", "signes"], ["discrets"], ["refuser", "enseignement", "programme"]] },
    { q: "Peut-on porter un signe religieux dans la rue ? Et cacher son visage ?", a: "Oui, chacun peut montrer sa religion dans l'espace public, porter un voile, une kippa, une croix ou un turban, dans le respect de l'ordre public. Mais la loi du 11 octobre 2010 interdit la dissimulation du visage dans l'espace public (cagoule, masque, voile intégral).", k: [["oui", "droit", "peut"], ["espace public", "rue"], ["ordre public"], ["2010"], ["dissimulation", "visage", "voile integral", "cagoule"]] }
  ]
});

L.push({
  id: "p1-2c", part: 1, sec: S2, title: "C. Une République démocratique", page: 14, icon: "🗳️", fig: "suffrage",
  body: [
    "La France est une démocratie, c'est-à-dire que la souveraineté nationale (le pouvoir) appartient au peuple français :",
    { q: "Article 3 de la Constitution de la Vème République de 1958 : « La souveraineté nationale appartient au peuple qui l'exerce par ses représentants et par la voie du référendum. »" },
    "La République est un régime politique dans lequel les dirigeants sont élus et gouvernent au nom du peuple.",
    "Ainsi, le Président de la République, les parlementaires, les maires, les représentants des régions, des départements et des communes, sont élus au suffrage universel direct ou indirect. Cela signifie que tous les citoyens, hommes et femmes, ayant au moins 18 ans (majorité civile) et disposant de leurs droits civils et politiques, ont le droit de voter et de se présenter aux élections dans les conditions fixées par la loi.",
    { tip: "Le suffrage universel direct permet aux citoyens de voter directement pour élire leurs représentants, tandis que dans le cadre du suffrage universel indirect, des personnes élues par les citoyens, élisent à leur tour les représentants." }
  ],
  quiz: [
    ["À qui appartient la souveraineté nationale ?", ["Au peuple", "Au Président", "Au Parlement", "Aux juges"], "Article 3 : « La souveraineté nationale appartient au peuple »."],
    ["Quel article de la Constitution porte sur la souveraineté nationale ?", ["L'article 3", "L'article 1er", "L'article 2", "L'article 10"], "Article 3 de la Constitution de 1958."],
    ["Comment le peuple exerce-t-il la souveraineté ?", ["Par ses représentants et par la voie du référendum", "Par la force", "Par les syndicats uniquement", "Par tirage au sort"], "Par ses représentants et par la voie du référendum."],
    ["À partir de quel âge peut-on voter en France ?", ["18 ans", "16 ans", "21 ans", "25 ans"], "Au moins 18 ans (majorité civile)."],
    ["Qu'est-ce que le suffrage universel indirect ?", ["Des élus choisis par les citoyens élisent à leur tour les représentants", "Les citoyens votent directement", "Le vote par internet", "Le vote par procuration"], "Des personnes élues par les citoyens élisent à leur tour les représentants."],
    ["Qu'est-ce que le suffrage universel direct ?", ["Les citoyens votent directement pour élire leurs représentants", "Les élus choisissent les représentants", "Le Président nomme les représentants", "Le vote est réservé aux hommes"], "Les citoyens votent directement."]
  ],
  oral: [
    { q: "Pourquoi dit-on que la France est une démocratie ?", a: "Parce que la souveraineté nationale appartient au peuple, qui l'exerce par ses représentants et par le référendum (article 3 de la Constitution). Les dirigeants sont élus au suffrage universel direct ou indirect par les citoyens d'au moins 18 ans qui ont leurs droits civils et politiques.", k: [["souverainete", "pouvoir"], ["peuple"], ["representants", "elus"], ["referendum"], ["suffrage universel", "direct", "indirect"], ["18 ans"]] }
  ]
});

L.push({
  id: "p1-2d", part: 1, sec: S2, title: "D. Une République sociale", page: 14, icon: "🫶", fig: "sociale",
  body: [
    "Le caractère social de la République est une conséquence du principe d'égalité :",
    { q: "« Les hommes naissent et demeurent libres et égaux en droits » affirme la Déclaration des droits de l'homme et du citoyen de 1789 (article 1er)." },
    "Pour que cette égalité de droits soit réelle, l'État favorise l'égalité des chances et contribue à l'amélioration de la condition des plus démunis ou fragiles, en intervenant notamment dans les domaines suivants :",
    { ul: [
      "l'éducation (école gratuite),",
      "le logement (politique de logement social),",
      "l'emploi (revenu de solidarité active et aide au retour à l'emploi),",
      "la santé (Sécurité sociale)."
    ] }
  ],
  quiz: [
    ["Que dit l'article 1er de la DDHC ?", ["« Les hommes naissent et demeurent libres et égaux en droits »", "« La liberté consiste à pouvoir faire tout ce qui ne nuit pas à autrui »", "« La souveraineté nationale appartient au peuple »", "« Nul ne doit être inquiété pour ses opinions »"], "Article 1er de la DDHC de 1789."],
    ["De quel principe le caractère social de la République est-il la conséquence ?", ["Le principe d'égalité", "Le principe de laïcité", "Le principe d'indivisibilité", "La liberté d'expression"], "C'est une conséquence du principe d'égalité."],
    ["Dans quel domaine l'État agit-il avec l'école gratuite ?", ["L'éducation", "Le logement", "La santé", "L'emploi"], "L'éducation (école gratuite)."],
    ["Quel dispositif concerne l'emploi ?", ["Le revenu de solidarité active et l'aide au retour à l'emploi", "La Sécurité sociale", "Le logement social", "L'école gratuite"], "L'emploi : RSA et aide au retour à l'emploi."],
    ["Quel dispositif relève de la santé ?", ["La Sécurité sociale", "Le RSA", "Le logement social", "Le bulletin de vote"], "La santé (Sécurité sociale)."],
    ["Que favorise l'État pour rendre l'égalité réelle ?", ["L'égalité des chances", "La concurrence", "Les privilèges", "Le prosélytisme"], "L'État favorise l'égalité des chances."]
  ],
  oral: [
    { q: "Que signifie « République sociale » ?", a: "C'est une conséquence du principe d'égalité : les hommes naissent et demeurent libres et égaux en droits. Pour rendre l'égalité réelle, l'État favorise l'égalité des chances et aide les plus démunis : école gratuite, logement social, revenu de solidarité active et aide au retour à l'emploi, Sécurité sociale.", k: [["egalite"], ["egalite des chances", "demunis", "fragiles"], ["ecole", "education"], ["logement"], ["emploi", "rsa", "solidarite active"], ["sante", "securite sociale"]] }
  ]
});

})(window.LESSONS);
