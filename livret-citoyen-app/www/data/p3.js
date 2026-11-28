/* Livret du citoyen – Partie 3 : Droits et devoirs des citoyens (pages 24 à 36) */
(function (L) {
var S1 = "I. Les droits fondamentaux";
var S2 = "II. Les obligations et devoirs des citoyens";

L.push({
  id: "p3-1", part: 3, sec: S1, title: "Les droits fondamentaux : introduction", page: 25, icon: "📚", fig: "sources_droits",
  body: [
    "Être citoyen d'un État signifie avoir la nationalité de cet État. C'est aussi, à ce titre, avoir des droits et des devoirs.",
    "Ces droits et devoirs conditionnent notre vie en société et garantissent un équilibre entre les libertés individuelles et le bien commun.",
    "Ce chapitre explore successivement les droits fondamentaux des citoyens et les devoirs qui les accompagnent.",
    "Il est important de noter que certains droits et devoirs sont spécifiques aux citoyens français, tels que le droit de vote ou la participation à la défense nationale et au jury d'assises. Cependant, la plupart des droits et devoirs s'appliquent à toutes les personnes résidant en France, quels que soient leur nationalité ou leur statut.",
    "En particulier, la loi et les règlements s'appliquent à tous. On peut, par exemple, citer le Code civil qui définit les règles essentielles applicables entre les personnes ou le Code pénal qui définit les infractions et précise les peines correspondant à leur sanction.",
    { tip: "Le Code civil a été promulgué en 1804 par Napoléon Bonaparte." },
    "En France, les droits fondamentaux sont principalement garantis par :",
    { ul: [
      "la Constitution de la Vème République (notamment son préambule),",
      "la Déclaration des droits de l'homme et du citoyen de 1789,",
      "le préambule de la Constitution de 1946,",
      "la Charte de l'environnement de 2004,",
      "et les textes internationaux ratifiés par la France, comme par exemple la Convention européenne de sauvegarde des droits de l'homme et des libertés fondamentales, aussi appelée Convention européenne des droits de l'homme (CEDH)."
    ] },
    { h: "Comment pouvez-vous vous renseigner sur les lois et les règles en vigueur ?" },
    { ul: [
      "Toutes les lois, souvent regroupées en codes, sont disponibles sur internet : www.legifrance.gouv.fr",
      "Le site www.vie-publique.fr présente les principales règles ainsi que le fonctionnement des institutions."
    ] }
  ],
  quiz: [
    ["Que signifie être citoyen d'un État ?", ["Avoir la nationalité de cet État, avec des droits et des devoirs", "Habiter dans cet État depuis un an", "Payer des impôts dans cet État", "Parler la langue de cet État"], "Être citoyen signifie avoir la nationalité de cet État, et donc des droits et des devoirs."],
    ["Quels droits/devoirs sont spécifiques aux citoyens français ?", ["Le droit de vote, la défense nationale et le jury d'assises", "Le respect des lois", "Le paiement des impôts", "La scolarisation des enfants"], "Droit de vote, défense nationale et jury d'assises."],
    ["La loi s'applique-t-elle aux étrangers résidant en France ?", ["Oui, la loi et les règlements s'appliquent à tous", "Non", "Seulement aux Européens", "Seulement s'ils ont un titre de séjour"], "La plupart des droits et devoirs s'appliquent à toutes les personnes résidant en France."],
    ["Que définit le Code pénal ?", ["Les infractions et les peines correspondantes", "Les règles entre les personnes (mariage, contrats…)", "Le fonctionnement de l'UE", "Les règles de la route uniquement"], "Le Code pénal définit les infractions et précise les peines."],
    ["Que définit le Code civil ?", ["Les règles essentielles applicables entre les personnes", "Les peines de prison", "Les impôts", "Les élections"], "Le Code civil définit les règles essentielles entre les personnes."],
    ["Qui a promulgué le Code civil et quand ?", ["Napoléon Bonaparte en 1804", "Louis XIV en 1685", "Charles de Gaulle en 1958", "Jules Ferry en 1882"], "Code civil promulgué en 1804 par Napoléon Bonaparte."],
    ["Quel site présente toutes les lois ?", ["www.legifrance.gouv.fr", "www.impots.gouv.fr", "www.ameli.fr", "www.caf.fr"], "Legifrance regroupe les lois et les codes."],
    ["Quel site présente les principales règles et le fonctionnement des institutions ?", ["www.vie-publique.fr", "www.legifrance.gouv.fr", "www.ants.gouv.fr", "www.pole-emploi.fr"], "vie-publique.fr."],
    ["Que signifie CEDH ?", ["Convention européenne des droits de l'homme", "Conseil d'État des droits humains", "Charte européenne de l'homme", "Code européen du droit humain"], "Convention européenne de sauvegarde des droits de l'homme et des libertés fondamentales."],
    ["Lequel de ces textes garantit les droits fondamentaux en France ?", ["La Charte de l'environnement de 2004", "Le Code de la route", "Le règlement intérieur d'une entreprise", "Le traité de Versailles"], "Constitution, DDHC 1789, préambule 1946, Charte de l'environnement 2004, textes internationaux."]
  ],
  oral: [
    { q: "Quels textes garantissent les droits fondamentaux en France ?", a: "La Constitution de la Ve République et son préambule, la Déclaration des droits de l'homme et du citoyen de 1789, le préambule de la Constitution de 1946, la Charte de l'environnement de 2004 et les textes internationaux comme la Convention européenne des droits de l'homme.", k: [["constitution"], ["1789", "declaration"], ["1946"], ["environnement", "2004"], ["cedh", "convention europeenne", "internationaux"]] },
    { q: "Les droits et devoirs concernent-ils seulement les Français ?", a: "Non. Certains sont propres aux citoyens français, comme le droit de vote, la défense nationale et le jury d'assises. Mais la plupart s'appliquent à toutes les personnes qui résident en France, quelle que soit leur nationalité. La loi s'applique à tous, par exemple le Code civil et le Code pénal.", k: [["non", "plupart", "tous"], ["vote"], ["defense", "jury"], ["residant", "resident", "nationalite"], ["code civil", "code penal", "loi"]] }
  ]
});

L.push({
  id: "p3-1a", part: 3, sec: S1, title: "A. Les droits liés à la liberté individuelle", page: 26, icon: "🗽", fig: "libertes",
  body: [
    { h: "1. La liberté de choix" },
    "La liberté de choix est une liberté personnelle, un principe fondamental, qui permet de décider de son mode de vie, de ses relations, de ses projets dans les limites de la loi.",
    "Cette liberté est notamment protégée par la Constitution de 1958 dont le préambule cite l'article 4 de la Déclaration des droits de l'homme et du citoyen de 1789 : « La liberté consiste à pouvoir faire tout ce qui ne nuit pas à autrui ».",
    { note: "« La Liberté guidant le peuple » peint par Eugène DELACROIX en 1830." },
    { h: "2. La liberté de pensée, de conscience et de religion" },
    "La liberté de pensée est un droit fondamental protégé notamment par la Constitution dont le préambule renvoie à l'article 10 de la Déclaration des droits de l'homme et du citoyen de 1789 : « Nul ne doit être inquiété pour ses opinions, même religieuses, pourvu que leur manifestation ne trouble pas l'ordre public établi par la loi. »",
    { tip: "Les personnes emprisonnées conservent la liberté de culte pendant leur détention." },
    "La liberté de pensée et la liberté de conscience permettent ainsi à chacun de croire, de réfléchir et de douter, sans contrainte. Cette liberté de pensée est totale.",
    "Chacun est donc libre de choisir sa religion et de la pratiquer librement. On peut croire en un ou plusieurs dieux, mais aussi ne pas croire et ne pas avoir de religion (cette notion est détaillée dans la partie « laïcité »).",
    "Enfin, tout individu est libre d'adhérer à un parti politique sans condition.",
    { h: "3. La liberté d'expression" },
    "Tous les individus sont libres d'exprimer leurs idées et opinions.",
    "Cette liberté d'expression s'exerce dans les limites fixées par la loi. En effet, aucun appel à la violence n'est autorisé et aucune insulte et/ou menace ne peut être dirigée vers la personne s'étant exprimée. L'État peut donc limiter la liberté d'expression, notamment pour éviter la diffusion de propos discriminatoires.",
    "De la même façon, la liberté d'expression sur les réseaux sociaux en France est protégée par la loi, mais les contenus qui incitent à la haine ou à la violence sont interdits.",
    { h: "Focus sur la liberté de la presse" },
    "Conformément à l'article 11 de la Déclaration des droits de l'homme et du citoyen, la « libre communication des pensées et des opinions » est un principe fondamental. Dans ce cadre, la presse est libre en France. Les journalistes peuvent donc librement informer le public sur ce qu'il se passe dans le pays et dans le monde. Ils peuvent aussi exprimer leur opinion sur les événements et diffuser des informations, y compris si cela concerne des institutions, des personnalités ou des croyances religieuses.",
    "Néanmoins, la liberté de la presse est encadrée par la loi. Les journalistes ne peuvent pas publier des propos diffamatoires, inciter à commettre des crimes ou des délits ou encore contester des crimes contre l'humanité. Dans de tels cas, ils s'exposent à des poursuites judiciaires.",
    { h: "Avez-vous le droit de tout dire, de tout exprimer publiquement ?" },
    "La liberté d'expression est un droit fondamental. Cependant, elle a des limites, pour respecter les droits des autres. Il est ainsi interdit de diffuser des injures, des propos diffamatoires, des provocations à la haine, ou de faire l'apologie de crimes contre l'humanité.",
    { h: "4. La liberté d'aller et venir" },
    "La liberté d'aller et venir est aussi appelée liberté de circulation.",
    "Tout citoyen est libre de circuler sur le territoire français et dans l'Union européenne. Les citoyens ont le droit d'entrer et de sortir du territoire librement. Cependant, les mineurs doivent obtenir une autorisation de sortie du territoire s'ils voyagent sans leurs parents.",
    "Les déplacements des citoyens français sur le territoire national ne font en principe l'objet d'aucun contrôle. La circulation y est libre.",
    "Plus largement, l'espace Schengen est une zone de libre circulation des personnes sans contrôle aux frontières intérieures. Il comprend aujourd'hui 23 États membres de l'Union européenne et 4 États associés (Norvège, Islande, Suisse, Liechtenstein).",
    "Certaines exceptions à la liberté de circulation peuvent néanmoins exister selon des situations particulières :",
    { ul: [
      "Les prisonniers sont privés de leur liberté de circulation le temps de leur peine ;",
      "Les étrangers non européens sont limités par la souveraineté des États qui posent des conditions pour l'entrée des étrangers sur le territoire, avec les visas ;",
      "En cas de « crise exceptionnelle et temporaire » comme un état d'urgence, l'État peut restreindre la liberté d'aller et venir."
    ] },
    { tip: "Pour les étrangers non ressortissants de l'Union Européenne, il est obligatoire de détenir un titre de séjour à l'expiration du visa (non renouvelé)." }
  ],
  quiz: [
    ["Quel tableau d'Eugène Delacroix (1830) illustre la liberté ?", ["La Liberté guidant le peuple", "Le Radeau de la Méduse", "La Joconde", "Le Sacre de Napoléon"], "« La Liberté guidant le peuple », Delacroix, 1830."],
    ["Que dit l'article 10 de la DDHC ?", ["« Nul ne doit être inquiété pour ses opinions, même religieuses, pourvu que leur manifestation ne trouble pas l'ordre public »", "« Les hommes naissent libres et égaux en droits »", "« La souveraineté appartient au peuple »", "« Une contribution commune est indispensable »"], "Article 10 de la DDHC."],
    ["Une personne emprisonnée conserve-t-elle la liberté de culte ?", ["Oui", "Non", "Seulement le dimanche", "Seulement si elle est française"], "Les personnes emprisonnées conservent la liberté de culte pendant leur détention."],
    ["La liberté de pensée est-elle limitée ?", ["Non, elle est totale", "Oui, par l'État", "Oui, par la religion", "Oui, à l'école"], "Cette liberté de pensée est totale."],
    ["Peut-on adhérer librement à un parti politique ?", ["Oui, sans condition", "Non", "Seulement après 25 ans", "Seulement avec l'accord du maire"], "Tout individu est libre d'adhérer à un parti politique sans condition."],
    ["Les contenus qui incitent à la haine sur les réseaux sociaux sont-ils autorisés ?", ["Non, ils sont interdits", "Oui, c'est la liberté d'expression", "Oui, s'ils sont anonymes", "Oui, s'ils sont privés"], "Les contenus incitant à la haine ou à la violence sont interdits."],
    ["Quel article de la DDHC garantit la « libre communication des pensées et des opinions » ?", ["L'article 11", "L'article 4", "L'article 13", "L'article 1er"], "Article 11 de la DDHC."],
    ["La presse est-elle libre en France ?", ["Oui, mais encadrée par la loi", "Non, elle est contrôlée par l'État", "Oui, sans aucune limite", "Seulement la presse écrite"], "La presse est libre, mais encadrée par la loi (pas de diffamation, etc.)."],
    ["Un journaliste peut-il critiquer une croyance religieuse ?", ["Oui", "Non", "Seulement sa propre religion", "Seulement avec autorisation"], "Ils peuvent diffuser des informations y compris sur les croyances religieuses."],
    ["Un journaliste peut-il contester un crime contre l'humanité ?", ["Non, il s'expose à des poursuites judiciaires", "Oui, c'est la liberté de la presse", "Oui, s'il cite ses sources", "Oui, à l'étranger"], "C'est interdit et passible de poursuites."],
    ["Comment appelle-t-on aussi la liberté d'aller et venir ?", ["La liberté de circulation", "La liberté de réunion", "La liberté d'association", "La liberté de choix"], "Liberté d'aller et venir = liberté de circulation."],
    ["Que doit obtenir un mineur qui voyage à l'étranger sans ses parents ?", ["Une autorisation de sortie du territoire", "Un visa", "Un permis de conduire", "Rien"], "Les mineurs doivent obtenir une autorisation de sortie du territoire."],
    ["Qu'est-ce que l'espace Schengen ?", ["Une zone de libre circulation des personnes sans contrôle aux frontières intérieures", "Une zone monétaire", "Une alliance militaire", "Un parlement"], "Zone de libre circulation sans contrôle aux frontières intérieures."],
    ["Combien d'États membres de l'UE font partie de l'espace Schengen ?", ["23 (et 4 États associés)", "27", "21", "12"], "23 États membres de l'UE et 4 associés (Norvège, Islande, Suisse, Liechtenstein)."],
    ["Lequel de ces pays est un État associé à Schengen sans être dans l'UE ?", ["La Suisse", "L'Irlande", "Le Royaume-Uni", "La Turquie"], "Norvège, Islande, Suisse, Liechtenstein."],
    ["Dans quel cas l'État peut-il restreindre la liberté d'aller et venir ?", ["En cas de crise exceptionnelle et temporaire comme un état d'urgence", "Pendant les vacances", "Le dimanche", "Jamais"], "En cas de « crise exceptionnelle et temporaire » (état d'urgence)."],
    ["Que doit détenir un étranger non européen à l'expiration de son visa ?", ["Un titre de séjour", "Un passeport européen", "Une carte d'électeur", "Rien"], "Il est obligatoire de détenir un titre de séjour à l'expiration du visa."],
    ["Que permet la liberté de choix ?", ["Décider de son mode de vie, de ses relations, de ses projets dans les limites de la loi", "Choisir de ne pas respecter la loi", "Choisir ses impôts", "Choisir son juge"], "Décider de son mode de vie, de ses relations, de ses projets dans les limites de la loi."]
  ],
  oral: [
    { q: "Avez-vous le droit de tout dire ?", a: "Non. La liberté d'expression est un droit fondamental, mais elle a des limites fixées par la loi pour respecter les droits des autres. Il est interdit de diffuser des injures, des propos diffamatoires, des provocations à la haine ou à la violence, ou de faire l'apologie de crimes contre l'humanité, y compris sur les réseaux sociaux.", k: [["non", "limites"], ["liberte d'expression"], ["injure", "insulte"], ["diffam"], ["haine", "violence"], ["crimes contre l'humanite", "apologie"], ["reseaux sociaux", "loi"]] },
    { q: "Que savez-vous de la liberté d'aller et venir ?", a: "C'est la liberté de circulation : on peut circuler librement en France et dans l'Union européenne, entrer et sortir du territoire. Les mineurs sans leurs parents ont besoin d'une autorisation de sortie du territoire. L'espace Schengen permet de circuler sans contrôle aux frontières intérieures. Il y a des exceptions : les prisonniers, les étrangers non européens qui ont besoin d'un visa ou d'un titre de séjour, et l'état d'urgence.", k: [["circulation", "circuler"], ["union europeenne", "territoire"], ["mineurs", "autorisation de sortie"], ["schengen"], ["prisonniers"], ["visa", "titre de sejour", "etrangers"], ["etat d'urgence", "crise"]] },
    { q: "Qu'est-ce que la liberté de la presse ?", a: "Selon l'article 11 de la DDHC, la libre communication des pensées et des opinions est un principe fondamental. La presse est libre : les journalistes informent et donnent leur opinion, même sur les institutions ou les religions. Mais elle est encadrée par la loi : pas de diffamation, pas d'incitation aux crimes, pas de contestation des crimes contre l'humanité.", k: [["article 11", "libre communication"], ["journalistes", "informer"], ["opinion"], ["institutions", "religi", "personnalites"], ["encadree", "loi", "diffam"]] }
  ]
});

L.push({
  id: "p3-1b", part: 3, sec: S1, title: "B. Les droits liés à la dignité", page: 28, icon: "🛡️", fig: "dignite",
  body: [
    { h: "1. Le droit au respect de la vie privée" },
    "Le droit au respect de la vie privée est garanti par la Constitution. Il implique notamment :",
    { ul: [
      "le respect de l'intimité, du secret médical, du droit à l'image... ;",
      "des limites aux pratiques de surveillance et d'enquête (comme les écoutes téléphoniques) ;",
      "la mise en place de règles afin de limiter les risques liés aux outils numériques."
    ] },
    "Le juge judiciaire veille au respect du droit à la vie privée.",
    "La protection contre les atteintes à ce droit inclut notamment :",
    { ul: [
      "le secret professionnel et médical : un médecin ne peut révéler les éléments du dossier médical d'une personne sans son consentement ;",
      "la protection de l'intimité : des éléments concernant les relations amoureuses ou les préférences sexuelles d'une personne ne peuvent être dévoilés à son insu ;",
      "la protection du droit à l'image : le droit à la vie privée et le droit à l'image sont des droits distincts mais étroitement liés. Il est interdit de photographier, filmer ou d'enregistrer une personne sans son autorisation, dans un lieu privé ou un lieu public où elle peut supposer qu'elle ne sera pas observée ou écoutée."
    ] },
    { h: "Je suis victime d'une violation de mon droit à la vie privée, que puis-je faire ?" },
    "Vous pouvez déposer une plainte auprès des forces de sécurité intérieure (police nationale ou gendarmerie nationale).",
    { h: "2. Le droit à la dignité de la personne humaine" },
    "Le droit à la dignité humaine implique qu'une personne ne doit jamais être traitée comme un objet ou un moyen.",
    "Ce principe est inscrit dans le préambule de la Constitution de 1946.",
    "La Charte des droits fondamentaux de l'Union européenne identifie 5 droits essentiels liés au respect de la personne humaine :",
    { ul: [
      "La dignité humaine,",
      "Le droit à la vie,",
      "Le droit à l'intégrité de la personne (protection du corps et de l'esprit d'une personne),",
      "L'interdiction de la torture et des traitements inhumains ou dégradants,",
      "L'interdiction de l'esclavage et du travail forcé."
    ] },
    { tip: "Une personne, employée par une entreprise et non rémunérée, est dans une situation d'atteinte à la dignité." },
    { h: "3. Le droit à disposer de son corps" },
    "Toute personne est libre de faire elle-même ses propres choix concernant son corps, notamment sur le plan médical, dans le respect de son intégrité et de sa dignité.",
    "Toute atteinte (viol, mutilation, stérilisation forcée, excision...) est interdite. Ces actes représentent une violation de ce droit, qui est sanctionnée par le juge.",
    "Le droit à disposer de son corps est garanti par plusieurs dispositifs législatifs et de santé publique.",
    { tip: "La vaccination est obligatoire pour les enfants. En revanche, toute personne est libre de refuser un traitement ou un acte médical." },
    "Le droit à la contraception, c'est-à-dire pouvoir choisir de ne pas devenir parent en usant de moyens de contraception afin d'éviter une grossesse, est ainsi garanti, y compris pour les mineurs.",
    "Depuis le 8 mars 2024, la liberté de recourir à l'avortement (appelé aussi interruption volontaire de grossesse ou IVG) est garantie par la Constitution. Ainsi une femme enceinte, même mineure, peut demander l'arrêt de sa grossesse en recourant à une IVG dans les conditions fixées par la loi.",
    "La décision d'avoir un enfant est aussi une liberté personnelle. La loi bioéthique du 2 août 2021 autorise la procréation médicalement assistée (PMA) à toutes les femmes. Elle aide les couples hétérosexuels, les couples lesbiens, ainsi que les femmes seules, à concevoir un enfant. En revanche, le recours à la gestation pour autrui (GPA), où une autre femme porte un enfant pour un couple, n'est pas autorisé et est un délit."
  ],
  quiz: [
    ["Un médecin peut-il révéler le dossier médical d'un patient sans son consentement ?", ["Non, c'est le secret médical", "Oui, à la famille", "Oui, à l'employeur", "Oui, à la police toujours"], "Le secret professionnel et médical protège la vie privée."],
    ["Peut-on filmer une personne sans son autorisation dans un lieu privé ?", ["Non, c'est interdit", "Oui", "Oui, si on ne publie pas", "Oui, si c'est un voisin"], "Il est interdit de photographier, filmer ou enregistrer une personne sans son autorisation."],
    ["Qui veille au respect du droit à la vie privée ?", ["Le juge judiciaire", "Le maire", "Le préfet", "Le Parlement"], "Le juge judiciaire."],
    ["Victime d'une violation de votre vie privée, que pouvez-vous faire ?", ["Déposer une plainte auprès de la police ou de la gendarmerie", "Rien", "Écrire au Président", "Se faire justice soi-même"], "Déposer plainte auprès des forces de sécurité intérieure."],
    ["Que signifie le droit à la dignité humaine ?", ["Une personne ne doit jamais être traitée comme un objet ou un moyen", "Chacun peut faire ce qu'il veut", "Le droit de vote", "Le droit de propriété"], "Une personne ne doit jamais être traitée comme un objet ou un moyen."],
    ["Dans quel texte est inscrit le principe de dignité humaine ?", ["Le préambule de la Constitution de 1946", "Le Code de la route", "Le traité de Rome", "La loi de 1905"], "Préambule de la Constitution de 1946."],
    ["Combien de droits essentiels liés au respect de la personne la Charte des droits fondamentaux de l'UE identifie-t-elle ?", ["5", "3", "10", "27"], "5 droits : dignité, vie, intégrité, interdiction de la torture, interdiction de l'esclavage."],
    ["Une personne employée et non rémunérée est dans une situation :", ["D'atteinte à la dignité", "Normale", "De bénévolat obligatoire", "De stage légal"], "C'est une atteinte à la dignité."],
    ["L'excision est-elle autorisée en France ?", ["Non, elle est interdite et sanctionnée", "Oui, si la famille le souhaite", "Oui, pour raisons religieuses", "Oui, à l'étranger"], "Toute atteinte (viol, mutilation, stérilisation forcée, excision…) est interdite."],
    ["La vaccination est-elle obligatoire pour les enfants ?", ["Oui", "Non", "Seulement à l'école privée", "Seulement en outre-mer"], "La vaccination est obligatoire pour les enfants."],
    ["Peut-on refuser un traitement médical ?", ["Oui, toute personne est libre de refuser un traitement ou un acte médical", "Non, jamais", "Seulement avec un avocat", "Seulement les majeurs de plus de 65 ans"], "Toute personne est libre de refuser un traitement ou un acte médical."],
    ["Le droit à la contraception est-il garanti aux mineurs ?", ["Oui", "Non", "Seulement avec l'accord des parents", "Seulement après 16 ans"], "Garanti, y compris pour les mineurs."],
    ["Depuis quand la liberté de recourir à l'IVG est-elle garantie par la Constitution ?", ["Le 8 mars 2024", "1975", "1958", "2021"], "Depuis le 8 mars 2024."],
    ["Une mineure peut-elle demander une IVG ?", ["Oui, dans les conditions fixées par la loi", "Non", "Seulement avec ses deux parents", "Seulement après 18 ans"], "Une femme enceinte, même mineure, peut demander une IVG."],
    ["Quelle loi autorise la PMA pour toutes les femmes ?", ["La loi bioéthique du 2 août 2021", "La loi de 1905", "La loi du 15 mars 2004", "La loi de 1901"], "Loi bioéthique du 2 août 2021."],
    ["La GPA (gestation pour autrui) est-elle autorisée en France ?", ["Non, c'est un délit", "Oui", "Oui, pour les couples mariés", "Oui, avec l'accord du juge"], "La GPA n'est pas autorisée et est un délit."],
    ["Les écoutes téléphoniques sont-elles libres ?", ["Non, il y a des limites aux pratiques de surveillance et d'enquête", "Oui, sans limite", "Oui, pour tout le monde", "Oui, pour les employeurs"], "Le respect de la vie privée implique des limites à la surveillance."]
  ],
  oral: [
    { q: "Qu'est-ce que le droit au respect de la vie privée ?", a: "Il est garanti par la Constitution. Il protège l'intimité, le secret médical et le droit à l'image : un médecin ne peut pas révéler un dossier médical sans consentement, on ne peut pas filmer ou photographier quelqu'un sans son autorisation. Il limite aussi la surveillance et les risques du numérique. Le juge judiciaire le protège et une victime peut porter plainte à la police ou à la gendarmerie.", k: [["intimite"], ["secret medical", "medecin"], ["image", "photographier", "filmer"], ["surveillance", "ecoutes", "numerique"], ["juge"], ["plainte", "police", "gendarmerie"]] },
    { q: "Que signifie le droit de disposer de son corps ?", a: "Chacun fait ses propres choix sur son corps, notamment médicaux. Les atteintes comme le viol, l'excision ou la stérilisation forcée sont interdites. On peut refuser un traitement, mais la vaccination des enfants est obligatoire. La contraception est garantie même aux mineurs, l'IVG est dans la Constitution depuis le 8 mars 2024, la PMA est ouverte à toutes les femmes depuis 2021, mais la GPA est interdite.", k: [["choix", "corps"], ["viol", "excision", "mutilation", "sterilisation"], ["refuser", "traitement"], ["vaccination"], ["contraception"], ["ivg", "avortement", "2024"], ["pma", "2021"], ["gpa", "interdite", "delit"]] },
    { q: "Qu'est-ce que la dignité de la personne humaine ?", a: "Une personne ne doit jamais être traitée comme un objet ou un moyen. C'est inscrit dans le préambule de 1946. La Charte des droits fondamentaux de l'UE cite la dignité, le droit à la vie, l'intégrité de la personne, l'interdiction de la torture et l'interdiction de l'esclavage et du travail forcé.", k: [["objet", "moyen"], ["1946"], ["vie"], ["integrite"], ["torture"], ["esclavage", "travail force"]] }
  ]
});

L.push({
  id: "p3-1c", part: 3, sec: S1, title: "C. Les droits liés à la sûreté et à la justice", page: 29, icon: "👩‍⚖️", fig: "justice",
  body: [
    { h: "1. Le droit à la sûreté" },
    "Il protège les personnes contre toute arrestation, détention ou sanction arbitraire.",
    "Personne ne peut être arrêté ou enfermé sans raison légale ou sans que les procédures prévues par la loi n'aient été respectées. Toute privation de liberté est contrôlée par un juge.",
    "La police et la gendarmerie assurent les missions de maintien de l'ordre et de la sécurité publique. Ils mènent les enquêtes judiciaires et ont des missions de prévention et d'assistance. Dans le cadre de ces missions et sous le contrôle du juge, elles ont le pouvoir d'arrêter, de détenir, d'interroger et de fouiller des personnes. En cas d'arrestation ou de garde à vue, la personne concernée est informée des motifs d'arrestation et de ses droits, notamment le droit de garder le silence, d'être assistée par un avocat et de prévenir un proche.",
    { h: "2. Le droit à la justice" },
    "Toute personne a la possibilité de faire valoir ses droits devant les tribunaux.",
    "Chacun a droit à un procès équitable, conduit par des juges indépendants et impartiaux. Toute personne a le droit d'être entendue, de se défendre, d'être assistée par un avocat et d'être traitée de manière égale.",
    "La présomption d'innocence s'applique tant qu'aucune condamnation définitive n'a été prononcée. Les peines doivent être prévues par la loi et proportionnées aux faits reprochés.",
    "Ces principes assurent une justice équitable, transparente et respectueuse des droits fondamentaux.",
    "Pour faciliter l'accès à la justice, plusieurs aides existent comme :",
    { ul: [
      "L'aide juridictionnelle : aide financière de l'État pour les personnes ayant peu de moyens financiers et qui ont besoin d'être accompagnées par un avocat lors d'un procès devant un tribunal français.",
      "Le Défenseur des droits : autorité administrative indépendante, créée en 2011, qui intervient en cas de litige avec une administration, de discrimination ou d'atteinte aux droits. Il défend, entre autres, les droits des usagers des services publics. Il est possible d'être reçu par un délégué dans des structures locales.",
      "Les maisons de justice et du droit : elles orientent et conseillent les personnes dans leurs démarches juridiques. Elles assurent des permanences gratuites grâce à des associations spécialisées, sous la coordination des conseils départementaux d'accès au droit (CDAD)."
    ] }
  ],
  quiz: [
    ["Contre quoi protège le droit à la sûreté ?", ["Toute arrestation, détention ou sanction arbitraire", "Les vols", "Les accidents de la route", "Les maladies"], "Il protège contre toute arrestation, détention ou sanction arbitraire."],
    ["Qui contrôle toute privation de liberté ?", ["Un juge", "Le maire", "Le préfet", "Le policier seul"], "Toute privation de liberté est contrôlée par un juge."],
    ["En garde à vue, quels droits a la personne ?", ["Garder le silence, être assistée par un avocat et prévenir un proche", "Aucun droit", "Seulement téléphoner à son employeur", "Partir quand elle veut"], "Droit au silence, à un avocat, de prévenir un proche."],
    ["Qu'est-ce que la présomption d'innocence ?", ["Une personne est considérée innocente tant qu'aucune condamnation définitive n'a été prononcée", "Une personne arrêtée est coupable", "Le droit de ne pas aller au tribunal", "Le droit de choisir son juge"], "Elle s'applique tant qu'aucune condamnation définitive n'a été prononcée."],
    ["Comment doivent être les peines ?", ["Prévues par la loi et proportionnées aux faits", "Décidées librement par la police", "Toujours de la prison", "Identiques pour tous les faits"], "Les peines doivent être prévues par la loi et proportionnées."],
    ["Qu'est-ce que l'aide juridictionnelle ?", ["Une aide financière de l'État pour payer un avocat quand on a peu de moyens", "Un avocat de l'État pour les entreprises", "Une amende", "Un service de police"], "Aide financière de l'État pour les personnes ayant peu de moyens."],
    ["Quand a été créé le Défenseur des droits ?", ["En 2011", "En 1958", "En 2004", "En 1789"], "Autorité administrative indépendante créée en 2011."],
    ["Dans quel cas peut-on saisir le Défenseur des droits ?", ["Litige avec une administration, discrimination ou atteinte aux droits", "Pour obtenir un emploi", "Pour divorcer", "Pour payer moins d'impôts"], "Litige avec l'administration, discrimination, atteinte aux droits."],
    ["Que proposent les maisons de justice et du droit ?", ["Des conseils et permanences gratuites pour les démarches juridiques", "Des jugements", "Des mariages", "Des cartes d'identité"], "Elles orientent et conseillent, avec des permanences gratuites."],
    ["Qui coordonne les maisons de justice et du droit ?", ["Les conseils départementaux d'accès au droit (CDAD)", "Les mairies", "Le Défenseur des droits", "Le ministère de l'Intérieur"], "Sous la coordination des CDAD."],
    ["Quels pouvoirs ont la police et la gendarmerie sous le contrôle du juge ?", ["Arrêter, détenir, interroger et fouiller des personnes", "Condamner des personnes", "Voter les lois", "Fixer les peines"], "Arrêter, détenir, interroger et fouiller, sous le contrôle du juge."],
    ["Comment doivent être les juges ?", ["Indépendants et impartiaux", "Élus par les partis", "Nommés par la police", "Choisis par les parties"], "Procès équitable conduit par des juges indépendants et impartiaux."]
  ],
  oral: [
    { q: "Quels sont vos droits si vous êtes arrêté ?", a: "Le droit à la sûreté protège contre toute arrestation arbitraire : on ne peut être arrêté que pour une raison légale, et toute privation de liberté est contrôlée par un juge. En garde à vue, on est informé des motifs et de ses droits : garder le silence, être assisté d'un avocat et prévenir un proche. La présomption d'innocence s'applique.", k: [["arbitraire", "raison legale"], ["juge"], ["silence"], ["avocat"], ["prevenir un proche", "proche"], ["presomption d'innocence", "innocen"]] },
    { q: "Quelles aides existent pour accéder à la justice ?", a: "L'aide juridictionnelle, aide financière de l'État pour payer un avocat quand on a peu de moyens ; le Défenseur des droits, autorité indépendante créée en 2011 contre les discriminations et les litiges avec l'administration ; les maisons de justice et du droit qui donnent des conseils gratuits.", k: [["aide juridictionnelle"], ["avocat", "financiere"], ["defenseur des droits"], ["2011", "discrimination", "administration"], ["maisons de justice", "maison de justice"], ["gratuit", "conseil"]] }
  ]
});

L.push({
  id: "p3-1d", part: 3, sec: S1, title: "D. Les droits politiques – E. Les droits environnementaux", page: 30, icon: "✊", fig: "droits_pol",
  body: [
    { h: "1. Le droit de vote et de se porter candidat aux élections" },
    "Le droit de vote et le droit de se porter candidat aux élections constituent les fondements de la démocratie représentative.",
    "Les modalités d'exercice de ces droits sont présentées dans les thématiques « système institutionnel et politique », et « principes et valeurs de la République » du présent livret.",
    { h: "2. La liberté de réunion" },
    "Toute personne dispose de la liberté de se rassembler pacifiquement pour exprimer des opinions, débattre ou défendre des intérêts communs. C'est une liberté importante pour le fonctionnement de la démocratie.",
    "Toutefois, s'il existe un risque de trouble à l'ordre public, par exemple de violences ou d'émeutes, l'autorité administrative (maire, préfet...), peut restreindre cette liberté, sous le contrôle du juge.",
    { h: "3. La liberté de manifester" },
    "Manifester fait partie des moyens d'expression collective traditionnels dans la vie politique et sociale française. Reconnue comme une liberté fondamentale dans la Déclaration des droits de l'homme et du citoyen, la manifestation est inscrite dans le droit français.",
    "Pour éviter les troubles à l'ordre public, une manifestation doit être déclarée auprès de l'administration. Cette déclaration préalable précise notamment le parcours de la manifestation et identifie les organisateurs.",
    { h: "4. La liberté d'association" },
    "La loi du 1er juillet 1901 reconnaît le droit de créer ou de rejoindre une association. Elle préserve la liberté et les droits des individus tout en permettant leur action.",
    "Cependant, les associations doivent respecter les lois de la République. Ainsi, une association qui ne respecte pas les principes républicains peut être dissoute par l'État.",
    { h: "E. Les droits environnementaux" },
    "Chacun a le droit de vivre dans un environnement équilibré et respectueux de la santé. Ce droit est reconnu par la Charte de l'environnement de 2004, intégrée dans la Constitution de 1958."
  ],
  quiz: [
    ["Que constituent le droit de vote et le droit d'être candidat ?", ["Les fondements de la démocratie représentative", "Des devoirs obligatoires", "Des privilèges des élus", "Des droits réservés aux hommes"], "Ce sont les fondements de la démocratie représentative."],
    ["Qui peut restreindre la liberté de réunion en cas de risque de trouble à l'ordre public ?", ["L'autorité administrative (maire, préfet…), sous le contrôle du juge", "N'importe quel citoyen", "Les syndicats", "Personne"], "Le maire, le préfet…, sous le contrôle du juge."],
    ["Que faut-il faire avant d'organiser une manifestation ?", ["La déclarer auprès de l'administration (parcours, organisateurs)", "Demander l'accord du Président", "Rien", "Payer une taxe"], "Une déclaration préalable précisant le parcours et les organisateurs."],
    ["Quelle loi reconnaît la liberté d'association ?", ["La loi du 1er juillet 1901", "La loi de 1905", "La loi de 1881", "La loi de 2004"], "Loi du 1er juillet 1901."],
    ["Une association qui ne respecte pas les principes républicains peut-elle être dissoute ?", ["Oui, par l'État", "Non, jamais", "Seulement par ses membres", "Seulement par l'UE"], "Elle peut être dissoute par l'État."],
    ["Quel texte reconnaît le droit de vivre dans un environnement équilibré ?", ["La Charte de l'environnement de 2004", "La DDHC de 1789", "La loi de 1901", "Le Code civil"], "Charte de l'environnement de 2004, intégrée dans la Constitution."],
    ["Dans quel texte la manifestation est-elle reconnue comme liberté fondamentale ?", ["La Déclaration des droits de l'homme et du citoyen", "Le Code de la route", "Le traité de Maastricht", "La loi de 1905"], "Reconnue comme une liberté fondamentale dans la DDHC."]
  ],
  oral: [
    { q: "Quelles libertés politiques connaissez-vous ?", a: "Le droit de vote et d'être candidat, fondements de la démocratie représentative ; la liberté de réunion pacifique, qui peut être restreinte par le maire ou le préfet en cas de trouble à l'ordre public ; la liberté de manifester, avec une déclaration préalable du parcours et des organisateurs ; la liberté d'association reconnue par la loi de 1901.", k: [["vote", "candidat"], ["reunion"], ["manifest"], ["declar", "parcours"], ["association", "1901"], ["ordre public"]] }
  ]
});

L.push({
  id: "p3-2", part: 3, sec: S2, title: "A. Respecter les lois et les institutions", page: 32, icon: "🚨", fig: "infractions",
  body: [
    "Les droits fondamentaux s'accompagnent de devoirs, qui visent à garantir la cohésion sociale, le respect des lois et le bon fonctionnement de la démocratie. Voici les principaux devoirs des citoyens français, tels qu'ils découlent de la Constitution, des lois et des principes républicains :",
    { h: "1. Le respect de la Constitution et des lois" },
    "Toute personne vivant en France a l'obligation de respecter les lois en vigueur, qui garantissent l'ordre public et la sécurité de tous.",
    "Le juge judiciaire veille à la bonne application des lois. Il peut prononcer des sanctions prévues par la loi si elle n'est pas respectée.",
    "Les infractions sont classées en trois catégories en fonction de leur gravité :",
    { h: "Les contraventions (infractions les moins graves)" },
    "Ce sont les infractions les moins graves. Il s'agit par exemple d'un excès de vitesse ou de tapage nocturne, et qui ne peuvent pas donner lieu à une peine de prison. Néanmoins, elles sont sanctionnées par une amende que la personne mise en cause est obligée de payer. Les auteurs de contraventions sont jugés par le tribunal de police.",
    { h: "Les délits (infractions intermédiaires)" },
    "Les délits concernent des faits plus graves que les contraventions : vol, fraude fiscale, abus de biens sociaux, harcèlement moral, agression sexuelle, homicide involontaire... Ils sont sanctionnés par une amende égale ou supérieure à 3 750 euros et une peine d'emprisonnement pouvant aller jusqu'à 10 ans.",
    "Les auteurs de délit sont jugés par le tribunal correctionnel.",
    { h: "Les crimes (infractions les plus graves)" },
    "Les crimes sont les infractions les plus graves : braquage, viol, assassinat, meurtre, terrorisme...",
    "Les crimes sont sanctionnés par une peine de réclusion criminelle pouvant aller jusqu'à la perpétuité (prison à vie).",
    "Les auteurs de crimes sont jugés par la cour d'assises ou la cour criminelle.",
    { tip: "Certaines condamnations graves (par exemple pour viols ou agressions sexuelles) peuvent entraîner la privation des droits civiques et politiques. Par conséquent, pendant plusieurs années, la personne condamnée ne peut plus voter ni se présenter à des élections." },
    { h: "2. Le respect des institutions" },
    "Le respect des institutions françaises repose sur la reconnaissance de l'autorité de l'État, des collectivités territoriales et de la justice, qui sont les fondements de l'organisation républicaine.",
    "Cela implique de respecter les agents publics, les élus locaux et les juges dans leurs fonctions.",
    "Pour garantir ce respect, le Code pénal prévoit des sanctions aggravées en cas d'atteinte à des personnes chargées d'une mission de service public comme les agents des forces de l'ordre, les juges ou les enseignants.",
    "L'article 433-5 du Code pénal sanctionne aussi l'outrage commis envers une personne chargée d'une mission de service public. Des peines renforcées sont prévues lorsqu'il vise une personne dépositaire de l'autorité publique, comme un policier, un magistrat ou un élu.",
    "Le refus d'obéir à un ordre d'un policier ou d'un gendarme est aussi un délit qui expose celui qui le commet à une sanction pénale.",
    "Afin de protéger les symboles qui représentent l'autorité et l'unité de la République, les atteintes aux symboles de la République sont également punies. Le Code pénal sanctionne ainsi l'outrage au drapeau tricolore ou à l'hymne national, notamment lorsqu'il est commis lors d'une manifestation publique.",
    "Enfin, les décisions de justice doivent être respectées par tous, conformément au principe de l'État de droit."
  ],
  quiz: [
    ["En combien de catégories les infractions sont-elles classées ?", ["3 : contraventions, délits, crimes", "2 : délits et crimes", "4", "5"], "Trois catégories selon leur gravité."],
    ["Quelle est l'infraction la moins grave ?", ["La contravention", "Le délit", "Le crime", "L'outrage"], "Les contraventions sont les infractions les moins graves."],
    ["Un excès de vitesse ou un tapage nocturne est :", ["Une contravention", "Un délit", "Un crime", "Rien"], "Exemples de contraventions."],
    ["Une contravention peut-elle entraîner une peine de prison ?", ["Non, seulement une amende", "Oui, jusqu'à 10 ans", "Oui, jusqu'à 1 an", "Oui, à perpétuité"], "Elles ne peuvent pas donner lieu à une peine de prison."],
    ["Quel tribunal juge les contraventions ?", ["Le tribunal de police", "Le tribunal correctionnel", "La cour d'assises", "Le Conseil constitutionnel"], "Le tribunal de police."],
    ["Le vol, la fraude fiscale, le harcèlement moral sont :", ["Des délits", "Des contraventions", "Des crimes", "Des fautes civiles"], "Ce sont des délits."],
    ["Quelle amende minimale pour un délit ?", ["3 750 euros", "1 500 euros", "750 euros", "10 000 euros"], "Amende égale ou supérieure à 3 750 euros."],
    ["Jusqu'à combien d'années de prison pour un délit ?", ["10 ans", "5 ans", "20 ans", "La perpétuité"], "Jusqu'à 10 ans d'emprisonnement."],
    ["Quel tribunal juge les délits ?", ["Le tribunal correctionnel", "Le tribunal de police", "La cour d'assises", "Le tribunal administratif"], "Le tribunal correctionnel."],
    ["Le braquage, le viol, le meurtre, le terrorisme sont :", ["Des crimes", "Des délits", "Des contraventions", "Des outrages"], "Les crimes sont les infractions les plus graves."],
    ["Quelle peine maximale pour un crime ?", ["La réclusion criminelle à perpétuité (prison à vie)", "10 ans", "Une amende", "La peine de mort"], "Peine pouvant aller jusqu'à la perpétuité."],
    ["Qui juge les crimes ?", ["La cour d'assises ou la cour criminelle", "Le tribunal de police", "Le tribunal correctionnel", "Le maire"], "La cour d'assises ou la cour criminelle."],
    ["Une condamnation grave peut-elle priver du droit de vote ?", ["Oui, privation des droits civiques et politiques pendant plusieurs années", "Non, jamais", "Seulement pour les contraventions", "Seulement pour les étrangers"], "Certaines condamnations graves entraînent la privation des droits civiques."],
    ["Quel article du Code pénal sanctionne l'outrage envers une personne chargée d'une mission de service public ?", ["L'article 433-5", "L'article 1er", "L'article 10", "L'article 222-1"], "Article 433-5 du Code pénal."],
    ["Refuser d'obéir à un ordre d'un policier est :", ["Un délit", "Une simple impolitesse", "Autorisé", "Une contravention sans amende"], "Le refus d'obéir est un délit exposant à une sanction pénale."],
    ["L'outrage au drapeau ou à l'hymne national est-il puni ?", ["Oui, par le Code pénal", "Non", "Seulement en temps de guerre", "Seulement pour les fonctionnaires"], "Le Code pénal sanctionne l'outrage au drapeau tricolore ou à l'hymne."],
    ["Les décisions de justice doivent-elles être respectées par tous ?", ["Oui, c'est le principe de l'État de droit", "Non, on peut les ignorer", "Seulement par les étrangers", "Seulement par les élus"], "Conformément au principe de l'État de droit."],
    ["Pourquoi le Code pénal prévoit-il des sanctions aggravées pour les atteintes aux enseignants ou policiers ?", ["Parce qu'ils sont chargés d'une mission de service public", "Parce qu'ils sont riches", "Parce qu'ils sont élus", "Ce n'est pas le cas"], "Sanctions aggravées pour atteintes à des personnes chargées d'une mission de service public."]
  ],
  oral: [
    { q: "Quelles sont les trois catégories d'infractions ?", a: "Les contraventions, les moins graves, comme l'excès de vitesse ou le tapage nocturne : amende, pas de prison, tribunal de police. Les délits, comme le vol ou la fraude fiscale : amende d'au moins 3 750 euros et jusqu'à 10 ans de prison, tribunal correctionnel. Les crimes, les plus graves, comme le meurtre, le viol ou le terrorisme : jusqu'à la perpétuité, cour d'assises ou cour criminelle.", k: [["contravention"], ["delit"], ["crime"], ["tribunal de police"], ["tribunal correctionnel"], ["cour d'assises", "cour criminelle"], ["amende"], ["10 ans", "3 750", "perpetuite"]] },
    { q: "Que signifie respecter les institutions ?", a: "C'est reconnaître l'autorité de l'État, des collectivités territoriales et de la justice, respecter les agents publics, les élus et les juges. L'outrage à un policier, un magistrat ou un élu est puni (article 433-5 du Code pénal), le refus d'obtempérer est un délit, l'outrage au drapeau ou à l'hymne est puni, et les décisions de justice doivent être respectées par tous.", k: [["autorite", "etat"], ["agents publics", "elus", "juges"], ["outrage"], ["policier", "gendarme", "obeir"], ["drapeau", "hymne", "symboles"], ["decisions de justice"]] }
  ]
});

L.push({
  id: "p3-2b", part: 3, sec: S2, title: "B. Valeurs – C. Vie démocratique – D. Charges publiques", page: 34, icon: "🧾", fig: "impots",
  body: [
    { h: "B. Respecter les principes et valeurs de la République" },
    "Être Français implique de partager les valeurs de liberté, d'égalité et de fraternité qui fondent la République et de s'engager à les respecter dans la vie quotidienne et en société.",
    "Ces notions sont détaillées dans la partie sur les « principes et valeurs de la République » du présent livret.",
    { h: "C. Participer à la vie démocratique" },
    { h: "1. Le vote" },
    "Bien que le vote ne soit pas obligatoire en France (contrairement à certains pays), c'est un devoir civique important. Il permet d'assurer la légitimité des représentants élus.",
    "L'organisation de la vie démocratique en France est développée dans la partie sur le « système institutionnel et politique » de ce livret.",
    { h: "2. Le respect des résultats électoraux" },
    "Le respect des résultats électoraux est un principe essentiel du fonctionnement démocratique et de l'État de droit. Ces résultats s'imposent à tout citoyen, quelles que soient ses opinions politiques.",
    { h: "D. Contribuer aux charges publiques" },
    "Le financement des services publics est un devoir constitutionnel. Cela veut dire que tous les habitants doivent contribuer, selon leurs moyens, à financer ces services. Ce devoir figure à l'article 13 de la DDHC de 1789 qui indique que « pour l'entretien de la force publique et pour les dépenses d'administration, une contribution commune est indispensable. »",
    "Tous les résidents, et pas uniquement les Français, doivent participer au financement des services publics comme les transports, les équipements collectifs, l'éducation, la santé et la sécurité.",
    "Concrètement, il est ainsi obligatoire, chaque année, pour toute personne majeure résidant en France et qui n'est plus rattachée au foyer fiscal de ses parents, de déclarer l'intégralité de ses revenus et de payer ses impôts.",
    { tip: "Une fausse déclaration à l'administration française peut être sanctionnée." }
  ],
  quiz: [
    ["Le vote est-il obligatoire en France ?", ["Non, mais c'est un devoir civique important", "Oui, sous peine d'amende", "Oui, pour les plus de 25 ans", "Non, et il n'a aucune importance"], "Le vote n'est pas obligatoire mais c'est un devoir civique."],
    ["À quoi sert le vote ?", ["À assurer la légitimité des représentants élus", "À payer moins d'impôts", "À choisir les juges", "À rien"], "Il permet d'assurer la légitimité des représentants élus."],
    ["Les résultats électoraux s'imposent-ils à tous ?", ["Oui, quelles que soient ses opinions politiques", "Non, seulement aux électeurs du gagnant", "Non, on peut les refuser", "Seulement aux élus"], "Ils s'imposent à tout citoyen."],
    ["Quel article de la DDHC prévoit une contribution commune (impôt) ?", ["L'article 13", "L'article 11", "L'article 4", "L'article 1er"], "Article 13 : « une contribution commune est indispensable »."],
    ["Qui doit financer les services publics ?", ["Tous les résidents, selon leurs moyens", "Seulement les Français", "Seulement les entreprises", "Seulement les riches"], "Tous les résidents, et pas uniquement les Français."],
    ["Qui doit déclarer ses revenus chaque année ?", ["Toute personne majeure résidant en France non rattachée au foyer fiscal de ses parents", "Seulement les salariés", "Seulement les Français", "Seulement les propriétaires"], "Obligation pour toute personne majeure résidant en France non rattachée au foyer de ses parents."],
    ["Une fausse déclaration à l'administration peut-elle être sanctionnée ?", ["Oui", "Non", "Seulement si elle est volontaire et importante", "Seulement pour les entreprises"], "Une fausse déclaration peut être sanctionnée."],
    ["Être Français implique de partager quelles valeurs ?", ["Liberté, égalité, fraternité", "Travail, famille, patrie", "Ordre et progrès", "Unité, foi, discipline"], "Les valeurs de liberté, d'égalité et de fraternité."]
  ],
  oral: [
    { q: "Pourquoi faut-il payer des impôts ?", a: "Contribuer aux charges publiques est un devoir constitutionnel, prévu par l'article 13 de la DDHC : une contribution commune est indispensable. Tous les résidents financent selon leurs moyens les services publics : transports, éducation, santé, sécurité. Chaque majeur doit déclarer tous ses revenus chaque année ; une fausse déclaration est sanctionnée.", k: [["devoir", "constitutionnel", "obligatoire"], ["article 13", "contribution commune"], ["services publics"], ["education", "sante", "securite", "transports"], ["moyens"], ["declarer", "revenus"], ["fausse declaration", "sanction"]] },
    { q: "Le vote est-il obligatoire ? Pourquoi voter ?", a: "Le vote n'est pas obligatoire en France, mais c'est un devoir civique important qui assure la légitimité des représentants élus. Et il faut respecter les résultats électoraux, quelles que soient ses opinions.", k: [["pas obligatoire", "non"], ["devoir civique", "devoir"], ["legitimite"], ["resultats", "respecter"]] }
  ]
});

L.push({
  id: "p3-2e", part: 3, sec: S2, title: "E. Défense – F. Environnement", page: 35, icon: "🎖️", fig: "defense",
  body: [
    { h: "E. Défendre la patrie et la sécurité nationale" },
    "La défense nationale repose en premier lieu sur une armée de métier et une stratégie de dissuasion nucléaire.",
    "S'il n'existe plus de service militaire obligatoire en France depuis 1997, les jeunes citoyens participent à une Journée sur la Défense et la Citoyenneté (JDC) qui les sensibilise à leurs responsabilités en matière de sécurité nationale et leur fait découvrir les missions des forces armées en temps de paix et en temps de guerre.",
    { tip: "Dès l'âge de 16 ans, les Françaises et les Français doivent se faire recenser à la mairie pour participer à la « Journée Défense et Citoyenneté »." },
    "Depuis le 1er janvier 2026, un service militaire volontaire (SMV) de 8 mois a été mis en place. Il s'adresse aux jeunes de 18 à 25 ans, français ou étrangers, exclus du marché de l'emploi. Il a pour but de leur apporter une formation et d'affirmer les valeurs de la République pour renforcer la cohésion nationale et créer une culture de l'engagement.",
    "Par ailleurs, plusieurs dispositifs de réserves permettent à des volontaires de s'investir au service de l'intérêt général : réserve militaire, réserve de la police, réserve citoyenne, réserve sanitaire...",
    "Enfin, en cas de crise ou de guerre, tout citoyen peut être appelé à participer à la défense du pays.",
    { note: "Photo : Liban – L'engagement de la France au sein de la Force intérimaire des Nations Unies (FINUL). Source : https://www.defense.gouv.fr/" },
    { h: "F. Protéger l'environnement" },
    "Depuis 2004, la Charte de l'environnement impose à chacun de contribuer à la protection de l'environnement. Son article 2 indique ainsi : « Toute personne a le devoir de prendre part à la préservation et à l'amélioration de l'environnement. »",
    "Cet engagement en faveur de la protection de l'environnement s'inscrit pleinement dans le respect des valeurs républicaines et notamment :",
    { ul: [
      "Égalité, pour que chacun ait accès à un environnement sain ;",
      "Fraternité, pour les générations futures et le bien commun."
    ] },
    "Des actions concrètes sont précisées dans la thématique « vivre dans la société française » du présent livret."
  ],
  quiz: [
    ["Sur quoi repose en premier lieu la défense nationale ?", ["Une armée de métier et une stratégie de dissuasion nucléaire", "Le service militaire obligatoire", "Les armées étrangères", "La police municipale"], "Armée de métier et dissuasion nucléaire."],
    ["Depuis quand le service militaire n'est-il plus obligatoire ?", ["1997", "1958", "2002", "1945"], "Depuis 1997."],
    ["Que signifie JDC ?", ["Journée Défense et Citoyenneté", "Jeunesse de la Démocratie Civique", "Juge de Droit Civil", "Journée des Droits Civiques"], "Journée sur la Défense et la Citoyenneté."],
    ["À quel âge faut-il se faire recenser à la mairie ?", ["Dès 16 ans", "À 18 ans", "À 14 ans", "À 21 ans"], "Dès l'âge de 16 ans."],
    ["Depuis quand existe le service militaire volontaire (SMV) de 8 mois ?", ["Depuis le 1er janvier 2026", "Depuis 1997", "Depuis 2020", "Depuis 2004"], "Depuis le 1er janvier 2026."],
    ["À qui s'adresse le SMV ?", ["Aux jeunes de 18 à 25 ans, français ou étrangers, exclus du marché de l'emploi", "À tous les Français de 16 ans", "Aux retraités", "Aux étudiants uniquement"], "Jeunes de 18 à 25 ans, français ou étrangers, exclus du marché de l'emploi."],
    ["Quelle est la durée du service militaire volontaire ?", ["8 mois", "12 mois", "1 mois", "2 ans"], "8 mois."],
    ["Laquelle de ces réserves existe ?", ["La réserve sanitaire", "La réserve fiscale", "La réserve électorale", "La réserve religieuse"], "Réserve militaire, de la police, citoyenne, sanitaire…"],
    ["Que dit l'article 2 de la Charte de l'environnement ?", ["« Toute personne a le devoir de prendre part à la préservation et à l'amélioration de l'environnement »", "« Chacun peut polluer librement »", "« L'État seul protège l'environnement »", "« Les entreprises sont responsables »"], "Article 2 de la Charte de l'environnement de 2004."],
    ["En cas de crise ou de guerre, qui peut être appelé à défendre le pays ?", ["Tout citoyen", "Seulement les militaires de métier", "Seulement les réservistes", "Personne"], "Tout citoyen peut être appelé à participer à la défense du pays."],
    ["Protéger l'environnement est lié à quelles valeurs ?", ["Égalité (environnement sain pour tous) et fraternité (générations futures)", "Laïcité et indivisibilité", "Liberté d'expression", "Souveraineté"], "Égalité et fraternité."]
  ],
  oral: [
    { q: "Quels sont les devoirs liés à la défense ?", a: "La défense repose sur une armée de métier et la dissuasion nucléaire. Le service militaire n'est plus obligatoire depuis 1997, mais dès 16 ans on se fait recenser à la mairie pour la Journée Défense et Citoyenneté. Depuis le 1er janvier 2026 il existe un service militaire volontaire de 8 mois pour les 18-25 ans. On peut s'engager dans les réserves, et en cas de crise ou de guerre tout citoyen peut être appelé.", k: [["armee de metier"], ["dissuasion", "nucleaire"], ["1997"], ["recense", "16 ans"], ["jdc", "journee defense"], ["volontaire", "smv", "2026"], ["reserve"], ["guerre", "crise"]] },
    { q: "Que dit la loi sur la protection de l'environnement ?", a: "La Charte de l'environnement de 2004, intégrée à la Constitution, reconnaît le droit de vivre dans un environnement équilibré et sain, et son article 2 impose à toute personne le devoir de prendre part à la préservation et à l'amélioration de l'environnement, par égalité et fraternité envers les générations futures.", k: [["charte"], ["2004"], ["devoir"], ["preservation", "amelioration", "proteger"], ["generations futures", "fraternite", "egalite"]] }
  ]
});

L.push({
  id: "p3-2g", part: 3, sec: S2, title: "G. Éducation – H. Entraide et solidarité", page: 36, icon: "🎓", fig: "entraide",
  body: [
    { h: "G. Éducation et transmission des valeurs" },
    { h: "1. La scolarité obligatoire" },
    "La scolarité est obligatoire de 3 à 16 ans. Les parents ont ainsi l'obligation de scolariser leurs enfants à compter de la rentrée scolaire de l'année civile où l'enfant atteint ses 3 ans. En cas de non-respect de cette obligation, les parents s'exposent à des poursuites judiciaires.",
    "Des précisions sur l'instruction obligatoire sont apportées dans la thématique « vivre dans la société française ».",
    { h: "2. La transmission des valeurs républicaines" },
    "La transmission des valeurs de la République, notamment la liberté, l'égalité, la fraternité et le principe de laïcité, est importante dans l'éducation des enfants. Cette mission éducative ne se limite pas à l'institution scolaire et doit aussi se faire par l'éducation familiale.",
    "En effet, les parents ont un rôle majeur pour transmettre ces valeurs à leurs enfants dans la vie de tous les jours. Ils sont les premiers acteurs de leur éducation.",
    "Cette transmission des valeurs concerne aussi les étrangers en France qui doivent s'engager, s'ils sont parents, à assurer à leur enfant une éducation respectueuse des valeurs et des principes de la République et à l'accompagner dans sa démarche d'intégration à travers notamment l'acquisition de la langue française (article 20 de la loi CIAI du 26 janvier 2024).",
    { h: "H. Entraide et solidarité" },
    "Le devoir d'aider les autres repose sur la valeur républicaine de fraternité.",
    "En droit, ce devoir peut se manifester à travers des obligations légales, comme l'assistance à personne en danger, qui impose à toute personne de porter secours à autrui, dans la mesure où elle peut le faire sans mettre sa propre vie en péril.",
    "La non-assistance à personne en danger est un délit puni par la loi.",
    { h: "Je suis témoin d'un accident grave, dois-je prévenir les secours ?" },
    "Oui, c'est le devoir d'assistance à personne en danger. Se soustraire à ce devoir constitue un manquement et donc un délit.",
    "Au-delà de ces obligations légales, l'entraide, que ce soit à travers des initiatives individuelles ou une implication dans la vie associative, est une valeur importante qui permet d'améliorer le vivre ensemble en renforçant les liens sociaux."
  ],
  quiz: [
    ["De quel âge à quel âge la scolarité est-elle obligatoire ?", ["De 3 à 16 ans", "De 6 à 16 ans", "De 3 à 18 ans", "De 6 à 18 ans"], "La scolarité est obligatoire de 3 à 16 ans."],
    ["Que risquent les parents qui ne scolarisent pas leur enfant ?", ["Des poursuites judiciaires", "Rien", "Un simple avertissement oral", "Une perte de nationalité"], "Ils s'exposent à des poursuites judiciaires."],
    ["Qui sont les premiers acteurs de l'éducation des enfants ?", ["Les parents", "L'école", "Le maire", "L'État"], "Les parents sont les premiers acteurs de leur éducation."],
    ["Quelle loi engage les parents étrangers à assurer une éducation respectueuse des valeurs de la République ?", ["La loi CIAI du 26 janvier 2024 (article 20)", "La loi de 1905", "La loi de 1901", "La loi du 15 mars 2004"], "Article 20 de la loi CIAI du 26 janvier 2024."],
    ["Sur quelle valeur repose le devoir d'aider les autres ?", ["La fraternité", "La liberté", "La laïcité", "L'indivisibilité"], "Il repose sur la valeur républicaine de fraternité."],
    ["La non-assistance à personne en danger est-elle punie ?", ["Oui, c'est un délit", "Non", "Seulement pour les médecins", "Seulement la nuit"], "C'est un délit puni par la loi."],
    ["Témoin d'un accident grave, devez-vous prévenir les secours ?", ["Oui, c'est le devoir d'assistance à personne en danger", "Non, ce n'est pas obligatoire", "Seulement si je connais la victime", "Seulement si je suis médecin"], "Oui, se soustraire à ce devoir est un délit."],
    ["Doit-on porter secours si cela met sa propre vie en péril ?", ["Non, le devoir s'applique sans mettre sa propre vie en péril", "Oui, toujours", "Oui, si la victime est un enfant", "Seulement les pompiers"], "Dans la mesure où elle peut le faire sans mettre sa propre vie en péril."],
    ["La transmission des valeurs républicaines se fait-elle uniquement à l'école ?", ["Non, aussi par l'éducation familiale", "Oui, seulement à l'école", "Seulement par l'État", "Seulement par les associations"], "Cette mission ne se limite pas à l'école et doit aussi se faire par la famille."]
  ],
  oral: [
    { q: "Quels sont les devoirs des parents ?", a: "Scolariser leurs enfants de 3 à 16 ans, sous peine de poursuites judiciaires, et transmettre au quotidien les valeurs de la République : liberté, égalité, fraternité et laïcité. Les parents sont les premiers acteurs de l'éducation. Les parents étrangers s'engagent aussi à accompagner l'intégration de l'enfant, notamment par l'apprentissage du français (loi CIAI de 2024).", k: [["scolar", "ecole"], ["3", "16"], ["poursuites"], ["valeurs"], ["liberte", "egalite", "fraternite", "laicite"], ["premiers acteurs", "parents"], ["langue francaise", "integration", "2024"]] },
    { q: "Vous êtes témoin d'un accident grave. Que faites-vous ?", a: "Je dois porter secours ou prévenir les secours : c'est le devoir d'assistance à personne en danger, dans la mesure où je ne mets pas ma propre vie en péril. La non-assistance à personne en danger est un délit puni par la loi.", k: [["secours", "appeler", "prevenir"], ["assistance a personne en danger", "assistance"], ["peril", "propre vie"], ["delit", "puni"]] }
  ]
});

})(window.LESSONS);
