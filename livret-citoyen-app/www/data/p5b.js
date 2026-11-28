/* Livret du citoyen – Partie 5 (2/2) : Urgences, travail, vie familiale (pages 69 à 76) */
(function (L) {
var S1 = "I. La vie quotidienne";
var S2 = "II. Travailler en France";
var S3 = "III. La vie familiale";

L.push({
  id: "p5-7", part: 5, sec: S1, title: "G. Les numéros d'urgence", page: 69, icon: "☎️", fig: "urgences",
  body: [
    "En cas d'urgence, les services d'urgence ainsi que d'autres services peuvent être contactés 24h/24 et 7j/7 par téléphone. Ces appels sont gratuits.",
    { h: "Numéros d'urgence" },
    { ul: [
      "15 : SAMU",
      "17 : Police secours",
      "18 : Sapeurs-pompiers",
      "112 : Appels d'urgence européen",
      "115 : Hébergement d'urgence",
      "119 : Enfance maltraitée",
      "196 : Secours en mer",
      "3919 : Violences conjugales",
      "3018 : Harcèlement scolaire",
      "114 : par SMS pour les personnes malentendantes"
    ] },
    { h: "D'autres services d'urgences existent :" },
    { ul: [
      "Alerte attentat : 197 ;",
      "Enfants disparus : 116 000 ;",
      "Risque pour la sécurité dans les transports en communs : 3117 ou par SMS au 31 177 ;",
      "Prévention du suicide : 31 14 ;",
      "Secours aéronautiques : 191."
    ] },
    { tip: "Les victimes de violence peuvent porter plainte auprès des services de sécurité intérieure (police nationale et gendarmerie nationale) et demander l'aide auprès d'associations." }
  ],
  quiz: [
    ["Quel numéro pour le SAMU ?", ["15", "17", "18", "112"], "15 : SAMU."],
    ["Quel numéro pour Police secours ?", ["17", "15", "18", "115"], "17 : Police secours."],
    ["Quel numéro pour les sapeurs-pompiers ?", ["18", "15", "17", "119"], "18 : Sapeurs-pompiers."],
    ["Quel est le numéro d'appel d'urgence européen ?", ["112", "911", "999", "115"], "112 : appel d'urgence européen."],
    ["Quel numéro pour l'hébergement d'urgence ?", ["115", "119", "112", "114"], "115 : hébergement d'urgence."],
    ["Quel numéro pour l'enfance maltraitée ?", ["119", "115", "3018", "116 000"], "119 : enfance maltraitée."],
    ["Quel numéro pour les violences conjugales ?", ["3919", "3018", "119", "31 14"], "3919 : violences conjugales."],
    ["Quel numéro pour le harcèlement scolaire ?", ["3018", "3919", "119", "3117"], "3018 : harcèlement scolaire."],
    ["Quel numéro (par SMS) pour les personnes malentendantes ?", ["114", "112", "115", "191"], "114 par SMS."],
    ["Quel numéro pour les secours en mer ?", ["196", "191", "197", "18"], "196 : secours en mer."],
    ["Quel numéro pour l'alerte attentat ?", ["197", "196", "191", "17"], "197 : alerte attentat."],
    ["Quel numéro pour les enfants disparus ?", ["116 000", "119", "3018", "115"], "116 000."],
    ["Quel numéro pour la prévention du suicide ?", ["31 14", "3919", "3117", "114"], "31 14."],
    ["Quel numéro pour un risque de sécurité dans les transports en commun ?", ["3117 (ou SMS au 31 177)", "3018", "112", "196"], "3117 ou SMS au 31 177."],
    ["Quel numéro pour les secours aéronautiques ?", ["191", "196", "197", "18"], "191."],
    ["Les appels aux numéros d'urgence sont-ils payants ?", ["Non, ils sont gratuits, 24h/24 et 7j/7", "Oui", "Seulement la nuit", "Seulement depuis un fixe"], "Ces appels sont gratuits, 24h/24 et 7j/7."]
  ],
  oral: [
    { q: "Citez les numéros d'urgence que vous connaissez.", a: "Le 15 pour le SAMU, le 17 pour la police, le 18 pour les pompiers, le 112 numéro d'urgence européen, le 115 pour l'hébergement d'urgence, le 119 pour l'enfance maltraitée, le 3919 pour les violences conjugales, le 3018 pour le harcèlement scolaire, le 114 par SMS pour les malentendants et le 196 pour les secours en mer. Ces appels sont gratuits, 24h/24.", k: [["15", "samu"], ["17", "police"], ["18", "pompiers"], ["112"], ["115"], ["119"], ["3919"], ["gratuit", "24"]] }
  ]
});

L.push({
  id: "p5-8", part: 5, sec: S2, title: "A. La réglementation du travail – B. Le contrat", page: 70, icon: "💼", fig: "travail",
  body: [
    { h: "A. La réglementation liée au travail" },
    "Le droit du travail est l'ensemble des règles juridiques qui concernent les relations professionnelles entre les salariés et les employeurs.",
    "Trois types de documents définissent ces règles :",
    { ul: [
      "Le code du travail fixe les droits et les obligations pour tous : contrat de travail, conditions de travail, salaire, durée légale du temps de travail par semaine (35 heures), etc.",
      "Les conventions collectives, accords négociés entre les organisations représentant les employeurs et les salariés. Elles concernent une activité donnée (exemple : transport routier) et adaptent les règles du code du travail sur des points précis en fonction de situations particulières liées à cette activité. Par exemple, elles peuvent adapter les règles relatives aux congés ou aux salaires minimum.",
      "Le règlement intérieur est un document rédigé par un employeur dont l'entreprise compte au moins 50 salariés. Il présente les règles internes de l'entreprise et détaille les droits et devoirs des salariés en matière de santé, de sécurité et de comportement au travail."
    ] },
    "Les salariés du secteur privé, âgés d'au moins 18 ans (16 ans sur autorisation parentale ou mineur émancipé), doivent percevoir un salaire au moins égal au SMIC (salaire minimum de croissance), qui est le salaire horaire minimum garanti en France.",
    { tip: "Chaque travailleur, sans condition, a le droit de rejoindre une organisation syndicale afin de le représenter au travail." },
    "Dans le cadre professionnel, aucune discrimination ne peut avoir lieu que ce soit envers le genre, la religion ou encore le physique. Toutefois, si un emploi exige un niveau de qualification, l'employeur peut exiger la présentation de diplômes pour vérifier que le candidat possède bien les qualifications requises.",
    "En cas de litige entre un employeur et son salarié, le conseil de prud'hommes est compétent pour juger ces situations.",
    { h: "B. Le contrat de travail" },
    "Lorsqu'une personne est embauchée après un entretien, un contrat de travail doit être signé entre le salarié et l'employeur.",
    "Ce document est obligatoire, il définit les conditions de travail et indique notamment plusieurs éléments importants :",
    { ul: [
      "le salaire,",
      "les compétences nécessaires (ce qu'il faut savoir faire),",
      "la date de début du contrat,",
      "la durée du travail (combien d'heures par semaine ou par trimestre, année...)",
      "le type de contrat..."
    ] },
    "Il existe plusieurs sortes de contrats dont les plus courants sont le contrat à durée déterminée (CDD) pour un travail temporaire, le contrat à durée indéterminée (CDI) pour un emploi permanent ou encore le contrat d'intérim."
  ],
  quiz: [
    ["Quelle est la durée légale du travail par semaine ?", ["35 heures", "39 heures", "40 heures", "30 heures"], "35 heures par semaine (code du travail)."],
    ["Quels documents définissent les règles du travail ?", ["Le code du travail, les conventions collectives et le règlement intérieur", "Le code de la route", "Le code civil uniquement", "La Constitution uniquement"], "Trois types de documents."],
    ["Qu'est-ce qu'une convention collective ?", ["Un accord négocié entre représentants des employeurs et des salariés pour une activité donnée", "Un contrat de mariage", "Un règlement de copropriété", "Une loi européenne"], "Elles adaptent le code du travail à une activité (ex. transport routier)."],
    ["À partir de combien de salariés le règlement intérieur est-il rédigé ?", ["Au moins 50 salariés", "10 salariés", "100 salariés", "1 salarié"], "Entreprise d'au moins 50 salariés."],
    ["Que signifie SMIC ?", ["Salaire minimum de croissance", "Système minimum d'indemnisation chômage", "Salaire moyen interprofessionnel", "Service municipal"], "SMIC : salaire horaire minimum garanti en France."],
    ["Qui doit percevoir au moins le SMIC ?", ["Les salariés du privé d'au moins 18 ans (16 ans avec autorisation ou émancipés)", "Seulement les fonctionnaires", "Seulement les cadres", "Personne"], "Salariés du secteur privé d'au moins 18 ans."],
    ["Un travailleur peut-il rejoindre un syndicat ?", ["Oui, sans condition", "Non", "Seulement les Français", "Seulement avec l'accord de l'employeur"], "Chaque travailleur, sans condition, a le droit de rejoindre un syndicat."],
    ["Un employeur peut-il exiger un diplôme ?", ["Oui, si l'emploi exige une qualification", "Non, c'est une discrimination", "Seulement dans le public", "Jamais"], "Si l'emploi exige un niveau de qualification."],
    ["Qui juge les litiges entre employeur et salarié ?", ["Le conseil de prud'hommes", "Le tribunal de police", "La cour d'assises", "Le maire"], "Le conseil de prud'hommes."],
    ["Le contrat de travail est-il obligatoire ?", ["Oui", "Non", "Seulement pour les CDI", "Seulement pour les cadres"], "Ce document est obligatoire."],
    ["Quel contrat correspond à un emploi permanent ?", ["Le CDI", "Le CDD", "L'intérim", "Le stage"], "CDI : contrat à durée indéterminée."],
    ["Quel contrat correspond à un travail temporaire ?", ["Le CDD", "Le CDI", "Le bail", "La convention collective"], "CDD : contrat à durée déterminée."],
    ["Que n'indique PAS forcément un contrat de travail ?", ["La religion du salarié", "Le salaire", "La date de début", "La durée du travail"], "Il indique salaire, compétences, date de début, durée du travail, type de contrat."]
  ],
  oral: [
    { q: "Quels sont vos droits en tant que salarié ?", a: "J'ai droit à un contrat de travail écrit qui indique le salaire, la date de début, la durée du travail et le type de contrat (CDI, CDD, intérim). Je dois être payé au moins le SMIC, la durée légale est de 35 heures par semaine. Je peux adhérer à un syndicat. Je ne dois subir aucune discrimination. En cas de litige, je peux saisir le conseil de prud'hommes.", k: [["contrat"], ["smic", "salaire"], ["35 heures"], ["syndicat"], ["discrimination"], ["prud'hommes", "prudhommes"], ["cdi", "cdd", "interim"]] }
  ]
});

L.push({
  id: "p5-9", part: 5, sec: S2, title: "C. Insertion – D. Entreprise – E. Emploi public", page: 71, icon: "🧑‍💼", fig: "emploi",
  body: [
    { h: "C. L'insertion professionnelle" },
    "Pour être accompagné dans la recherche d'emploi et être indemnisé en cas de perte d'emploi, il faut s'inscrire à France Travail.",
    "Il s'agit d'un organisme public qui aide les personnes à trouver un emploi tant en insertion professionnelle qu'en retour à l'emploi. Il peut proposer des formations. Les conseils donnés sont adaptés à la situation de chacun. Cet accompagnement est réalisé par les Missions Locales pour les jeunes de moins de 25 ans.",
    "Enfin, si les conditions sont remplies (avoir travaillé suffisamment longtemps, ne pas avoir quitté son travail de manière volontaire...), France Travail peut verser chaque mois, aux personnes ayant perdu leur emploi, une aide financière appelée Allocation d'aide au retour à l'emploi (ARE).",
    { h: "D. La création d'entreprise" },
    "Chacun est libre de créer son entreprise en France. Il n'est pas nécessaire d'être français.",
    "La création d'une activité exige cependant des démarches administratives. Il s'agit notamment :",
    { ul: [
      "d'enregistrer les statuts de la société,",
      "d'immatriculer l'entreprise,",
      "de publier son activité dans un journal d'annonces légales,",
      "de déclarer le siège social..."
    ] },
    "Les règles liées à la création d'entreprise varient selon la nature de l'activité. Quatre grand secteurs d'activités sont distingués :",
    { ul: [
      "l'artisanat : l'artisan exerce une activité indépendante de production, de transformation ou de prestations de services,",
      "le commerce : le commerçant effectue des opérations commerciales (achats pour revente, opérations d'intermédiaire, transport de marchandises...),",
      "les professions libérales : elles se caractérisent essentiellement par une offre de services non commerciaux, comme les médecins, les avocats...",
      "l'activité agricole."
    ] },
    "Sur l'ensemble du territoire français, il existe des structures qui aident les personnes qui veulent créer leur entreprise. Elles peuvent donner des conseils, aider à planifier le projet et même chercher des financements (chambre des métiers et de l'artisanat (CMA), chambre de commerce et d'industrie (CCI)...).",
    { h: "E. L'accès à l'emploi public" },
    "L'accès aux emplois dans la fonction publique, est ouvert à tous sans discrimination. La sélection se fait uniquement en fonction des compétences et des qualités.",
    "Pour pouvoir se porter candidat à un concours de la fonction publique, il faut toutefois remplir des conditions d'âge, de diplôme, avoir la nationalité française (ou celle d'un pays de l'Union européenne ou de l'Espace économique européen), jouir de ses droits civiques et n'avoir fait l'objet d'aucune condamnation inscrite au bulletin n°2 du casier judiciaire.",
    "Les candidats européens n'ont pas accès aux emplois dits de « souveraineté » (emplois dans la défense ou les affaires étrangères par exemple).",
    "Dans la fonction publique territoriale, contrairement à la fonction publique d'État, l'admission au concours ne signifie pas l'affectation immédiate à un poste. Les candidats admis sont alors inscrits sur une liste et doivent ensuite postuler eux-mêmes à un emploi.",
    { h: "Qu'est-ce qu'un fonctionnaire ? (infographie Vie publique, © DILA 2024)" },
    "C'est un agent public titulaire qui travaille dans l'une des trois fonctions publiques : Fonction publique d'État, Fonction publique territoriale, Fonction publique hospitalière.",
    "Pour garantir l'égal accès à la fonction publique, il est recruté par concours (sauf exceptions). Après une période de stage, il est titularisé dans un grade (A, B ou C) et devient fonctionnaire. Il occupe un emploi permanent (selon son grade) au sein de l'administration.",
    "Son statut est régi par le code général de la fonction publique."
  ],
  quiz: [
    ["Où s'inscrire pour être accompagné dans la recherche d'emploi ?", ["France Travail", "La CAF", "La CPAM", "La préfecture"], "Il faut s'inscrire à France Travail."],
    ["Qui accompagne les jeunes de moins de 25 ans vers l'emploi ?", ["Les Missions Locales", "Les mairies", "Les CCI", "Les syndicats"], "Les Missions Locales pour les moins de 25 ans."],
    ["Comment s'appelle l'allocation versée après une perte d'emploi ?", ["L'Allocation d'aide au retour à l'emploi (ARE)", "Le RSA", "Le SMIC", "La prime d'activité"], "L'ARE, versée par France Travail sous conditions."],
    ["Faut-il être français pour créer une entreprise en France ?", ["Non", "Oui", "Oui, ou européen", "Seulement pour le commerce"], "Il n'est pas nécessaire d'être français."],
    ["Laquelle est une démarche de création d'entreprise ?", ["Immatriculer l'entreprise", "Passer un concours", "S'inscrire sur les listes électorales", "Demander une carte Vitale"], "Statuts, immatriculation, annonce légale, siège social…"],
    ["Combien de grands secteurs d'activités pour la création d'entreprise ?", ["4 : artisanat, commerce, professions libérales, agriculture", "2", "3", "5"], "Quatre grands secteurs."],
    ["Médecins et avocats exercent :", ["Des professions libérales", "Du commerce", "De l'artisanat", "Une activité agricole"], "Services non commerciaux."],
    ["Quelles structures aident à créer une entreprise ?", ["La CMA et la CCI", "La CPAM et la CAF", "Le SAMU", "Le Conseil constitutionnel"], "Chambre des métiers et de l'artisanat, chambre de commerce et d'industrie."],
    ["Comment se fait la sélection dans la fonction publique ?", ["Uniquement en fonction des compétences et des qualités", "Selon l'origine", "Selon la religion", "Par tirage au sort"], "Ouverte à tous sans discrimination."],
    ["Un Européen peut-il passer un concours de la fonction publique française ?", ["Oui, sauf pour les emplois de souveraineté", "Non, jamais", "Oui, pour tous les emplois", "Seulement dans l'hospitalière"], "Les candidats européens n'ont pas accès aux emplois de souveraineté (défense, affaires étrangères…)."],
    ["Quelle condition judiciaire pour passer un concours ?", ["Aucune condamnation inscrite au bulletin n°2 du casier judiciaire", "Avoir un casier vierge depuis la naissance", "Aucune", "Avoir été juré"], "Aucune condamnation au bulletin n°2."],
    ["Combien de fonctions publiques existe-t-il ?", ["3 : d'État, territoriale, hospitalière", "2", "4", "1"], "Trois fonctions publiques."],
    ["Comment est recruté un fonctionnaire (sauf exceptions) ?", ["Par concours", "Par cooptation", "Par élection", "Par héritage"], "Par concours, pour garantir l'égal accès."],
    ["Dans quels grades un fonctionnaire est-il titularisé ?", ["A, B ou C", "1, 2 ou 3", "Junior ou senior", "Bronze, argent, or"], "Grade A, B ou C."],
    ["Quel texte régit le statut des fonctionnaires ?", ["Le code général de la fonction publique", "Le code du travail", "Le code civil", "Le code pénal"], "Le code général de la fonction publique."],
    ["Dans la fonction publique territoriale, être admis au concours signifie-t-il avoir un poste ?", ["Non, il faut postuler soi-même après inscription sur une liste", "Oui, immédiatement", "Oui, après un an", "Oui, à Paris"], "Contrairement à la fonction publique d'État."]
  ],
  oral: [
    { q: "Vous perdez votre emploi. Que faites-vous ?", a: "Je m'inscris à France Travail, organisme public qui m'accompagne dans ma recherche d'emploi, propose des formations et peut me verser l'Allocation d'aide au retour à l'emploi si j'ai travaillé assez longtemps et que je n'ai pas quitté mon emploi volontairement. Les jeunes de moins de 25 ans sont suivis par les Missions Locales.", k: [["france travail"], ["inscri"], ["formation", "accompagn"], ["are", "allocation", "retour a l'emploi"], ["conditions", "volontaire", "travaille"], ["missions locales", "25 ans"]] },
    { q: "Comment devenir fonctionnaire ?", a: "La fonction publique est ouverte à tous sans discrimination, selon les compétences. Il faut passer un concours et remplir des conditions : âge, diplôme, nationalité française ou européenne (sauf emplois de souveraineté), droits civiques et casier judiciaire sans condamnation au bulletin n°2. Il y a trois fonctions publiques : d'État, territoriale et hospitalière. Après un stage, on est titularisé en catégorie A, B ou C.", k: [["concours"], ["nationalite", "europeen"], ["droits civiques"], ["casier", "bulletin"], ["etat", "territoriale", "hospitaliere"], ["a, b", "grade", "titularis"]] }
  ]
});

L.push({
  id: "p5-10", part: 5, sec: S3, title: "A. Le mariage – B. Les droits des parents", page: 73, icon: "💍", fig: "mariage",
  body: [
    { h: "A. Le mariage" },
    "En France, seul le mariage civil célébré en mairie est reconnu par la loi. Le mariage est célébré par le maire ou un adjoint au maire à la mairie de la commune où vit au moins l'un des deux futurs mariés ou l'un de leurs parents. Le jour de la cérémonie de mariage civil, les mariés reçoivent leur acte de mariage français et un livret de famille.",
    "Le mariage est possible à partir de 18 ans. Il est aussi possible, à partir de 16 ans, mais seulement si le procureur de la République accorde une autorisation spéciale et si les parents du mineur acceptent l'union (art 145 et 148 du code civil).",
    { tip: "L'état civil permet de mettre à jour les informations officielles sur la vie d'une personne et désigne également le service public chargé au sein d'une commune (ou du Ministère des Affaires Étrangères pour les personnes nées à l'étranger), de dresser les actes d'état civil. La déclaration de la naissance des enfants (dans les 5 jours qui suivent la naissance), des mariages et des décès est obligatoire." },
    "La polygamie (être marié à plusieurs personnes à la fois) est interdite par la loi et constitue une infraction pénale.",
    "Depuis le 17 mai 2013, la loi ouvrant le mariage aux couples de personnes de même sexe a été promulguée. La France est devenue le 14ème pays du monde à autoriser le mariage homosexuel.",
    "En cas de séparation, les époux peuvent divorcer soit devant un juge, soit par consentement mutuel devant un notaire. L'autorité parentale sur leurs enfants continue d'être exercée par les deux parents, sauf décision de justice contraire.",
    { h: "B. Les droits des parents" },
    "Pendant la période de grossesse et de congé maternité, la loi garantit à la femme de conserver son emploi. En effet, l'employeur ne peut pas licencier la salariée pour ce motif.",
    "Depuis le 1er juillet 2021, le congé paternité dure 28 jours.",
    "Après la naissance ou l'adoption d'un enfant de moins de 16 ans, tout(e) salarié(e) peut bénéficier d'un congé parental d'éducation. Ce congé permet au parent concerné d'interrompre ou de réduire son activité professionnelle pour élever cet enfant.",
    "De plus, les parents d'un enfant né ou adopté à compter du 1er janvier 2026 bénéficient d'un « congé supplémentaire de naissance », d'un ou de deux mois, selon le choix du parent. Ce congé peut être pris à compter du mois de juillet 2026."
  ],
  quiz: [
    ["Quel mariage est reconnu par la loi en France ?", ["Seul le mariage civil célébré en mairie", "Le mariage religieux", "Les deux", "Le mariage coutumier"], "Seul le mariage civil célébré en mairie est reconnu."],
    ["Qui célèbre le mariage civil ?", ["Le maire ou un adjoint au maire", "Un prêtre ou un imam", "Un notaire", "Un juge"], "Le maire ou un adjoint, à la mairie."],
    ["Que reçoivent les mariés le jour du mariage ?", ["Leur acte de mariage et un livret de famille", "Une carte Vitale", "Un passeport", "Un titre de séjour"], "Acte de mariage français et livret de famille."],
    ["À partir de quel âge peut-on se marier ?", ["18 ans (16 ans avec autorisation du procureur et des parents)", "16 ans librement", "21 ans", "15 ans"], "18 ans ; 16 ans avec autorisation spéciale du procureur et accord des parents."],
    ["La polygamie est-elle autorisée en France ?", ["Non, c'est une infraction pénale", "Oui", "Oui, si la religion l'autorise", "Oui, pour les étrangers"], "Interdite par la loi, infraction pénale."],
    ["Dans quel délai faut-il déclarer la naissance d'un enfant ?", ["Dans les 5 jours", "Dans le mois", "Dans l'année", "Dans les 48 heures"], "Dans les 5 jours qui suivent la naissance."],
    ["Quel rang mondial la France a-t-elle pour l'autorisation du mariage homosexuel ?", ["14e pays", "1er pays", "27e pays", "5e pays"], "14ème pays du monde."],
    ["Comment peut-on divorcer ?", ["Devant un juge ou par consentement mutuel devant un notaire", "Devant le maire uniquement", "Par simple déclaration orale", "C'est interdit"], "Devant un juge, ou par consentement mutuel devant un notaire."],
    ["Après un divorce, qui exerce l'autorité parentale ?", ["Les deux parents, sauf décision de justice contraire", "La mère seulement", "Le père seulement", "L'État"], "Les deux parents continuent de l'exercer."],
    ["Un employeur peut-il licencier une salariée parce qu'elle est enceinte ?", ["Non", "Oui", "Seulement dans le privé", "Seulement si elle est en CDD"], "La loi garantit de conserver son emploi."],
    ["Combien de jours dure le congé paternité depuis le 1er juillet 2021 ?", ["28 jours", "11 jours", "14 jours", "3 mois"], "28 jours."],
    ["Qu'est-ce que le congé parental d'éducation ?", ["Interrompre ou réduire son activité pour élever un enfant de moins de 16 ans", "Des vacances payées", "Un congé maladie", "Une formation"], "Après la naissance ou l'adoption d'un enfant de moins de 16 ans."],
    ["Combien dure le congé supplémentaire de naissance (enfants nés à partir du 1er janvier 2026) ?", ["Un ou deux mois, au choix du parent", "28 jours", "6 mois", "1 an"], "Un ou deux mois, pris à compter de juillet 2026."],
    ["Qui dresse les actes d'état civil pour les personnes nées à l'étranger ?", ["Le Ministère des Affaires Étrangères", "La mairie de Paris", "La préfecture", "Le consulat du pays d'origine"], "Le service de l'état civil du Ministère des Affaires Étrangères."],
    ["Quels articles du code civil encadrent le mariage dès 16 ans ?", ["Articles 145 et 148", "Articles 1 et 2", "Article 371-1", "Article 433-5"], "Art. 145 et 148 du code civil."]
  ],
  oral: [
    { q: "Quelles sont les règles du mariage en France ?", a: "Seul le mariage civil en mairie, célébré par le maire ou un adjoint, est reconnu par la loi. On peut se marier à 18 ans, ou dès 16 ans avec l'autorisation du procureur et des parents. Les mariés reçoivent un acte de mariage et un livret de famille. La polygamie est interdite. Le mariage est ouvert aux couples de même sexe depuis 2013. On peut divorcer devant un juge ou par consentement mutuel devant un notaire ; les deux parents gardent l'autorité parentale.", k: [["civil", "mairie"], ["maire"], ["18 ans"], ["16", "procureur"], ["livret de famille", "acte de mariage"], ["polygamie", "interdite"], ["meme sexe", "2013", "homosexuel"], ["divorce", "notaire", "juge"]] },
    { q: "Quels sont les droits des parents qui travaillent ?", a: "Une femme enceinte ou en congé maternité ne peut pas être licenciée pour ce motif. Le congé paternité dure 28 jours depuis 2021. Le congé parental d'éducation permet d'arrêter ou réduire son activité pour élever un enfant de moins de 16 ans. Et pour les enfants nés à partir de 2026, il y a un congé supplémentaire de naissance d'un ou deux mois.", k: [["licenci", "enceinte", "maternite"], ["paternite"], ["28"], ["parental"], ["supplementaire", "2026", "un ou deux mois"]] }
  ]
});

L.push({
  id: "p5-11", part: 5, sec: S3, title: "Les droits des enfants – Les obligations parentales", page: 74, icon: "🧒", fig: "enfants",
  body: [
    { h: "Les droits des enfants" },
    "En 1989, 196 États ont signé un document sur les droits de l'enfant dans le cadre de l'Organisation des Nations Unies (ONU). Ce document s'appelle la Convention Internationale des Droits de l'Enfant. Cette convention présente les droits fondamentaux des enfants. Elle impose des obligations aux États qui l'ont signée. Elle assure donc la protection des enfants.",
    "C'est le fondement de toute l'action de l'UNICEF, une organisation qui dépend de l'ONU.",
    "Voici quelques droits de l'enfant :",
    { ul: [
      "L'égalité (être traité de la même façon que les autres enfants) ;",
      "Avoir un nom, une identité ;",
      "Être soigné, protégé des maladies, avoir une alimentation suffisante et équilibrée ;",
      "Aller à l'école ;",
      "Protection de la vie privée ;",
      "Être protégé contre la violence ;",
      "Être protégé contre l'exploitation ;",
      "Pouvoir s'informer et s'exprimer, être entendu sur les questions qui le concernent ;",
      "Les enfants en situation de handicap ont aussi droit à la même vie que les autres. Ils peuvent par ailleurs bénéficier d'un emploi du temps aménagé."
    ] },
    { h: "Les obligations parentales" },
    "L'article 371-1 du code civil définit l'autorité parentale. Il s'agit d'un ensemble de droits et de devoirs dont l'objectif est de protéger l'intérêt de l'enfant et de favoriser son bien-être.",
    "L'autorité parentale appartient aux parents jusqu'à ce que l'enfant devienne adulte (majorité ou émancipation) pour le protéger, assurer son éducation et permettre son développement dans le respect dû à sa personne (sécurité, santé, vie privée et moralité).",
    { tip: "Il n'est pas possible de déshériter en totalité son/ses enfants et le partage doit être équitable entre tous les membres constituant la fratrie." },
    "En pratique, les parents doivent veiller à la sécurité de l'enfant, surveiller ses relations, ses déplacements, ses communications, son utilisation des réseaux sociaux. Ils ont l'obligation de protéger l'enfant contre, par exemple, le racket, le viol, la prostitution, les addictions, le harcèlement, la violence...",
    "Ils doivent également assurer la santé de l'enfant, protéger sa vie privée, son image et garantir son bien-être (alimentation, hébergement, loisirs...).",
    "L'autorité parentale s'exerce sans violences physiques ou psychologiques.",
    "Toutes maltraitances physiques, comme l'excision et les châtiments corporels, sont interdites par la loi car elles portent atteinte à l'intégrité physique et à la dignité de l'enfant.",
    "Les parents associent l'enfant aux décisions qui le concernent, selon son âge et son degré de maturité."
  ],
  quiz: [
    ["En quelle année a été signée la Convention internationale des droits de l'enfant ?", ["1989", "1789", "1945", "2000"], "En 1989, par 196 États, dans le cadre de l'ONU."],
    ["Combien d'États ont signé la Convention internationale des droits de l'enfant ?", ["196", "27", "93", "50"], "196 États."],
    ["Quelle organisation de l'ONU agit sur la base de cette convention ?", ["L'UNICEF", "L'UNESCO", "L'OTAN", "L'OIF"], "L'UNICEF."],
    ["Lequel est un droit de l'enfant ?", ["Avoir un nom, une identité", "Travailler dès 10 ans", "Voter", "Conduire"], "Égalité, nom et identité, soins, école, vie privée, protection…"],
    ["Quel article du code civil définit l'autorité parentale ?", ["L'article 371-1", "L'article 145", "L'article 433-5", "L'article 1er"], "Article 371-1 du code civil."],
    ["Jusqu'à quand l'autorité parentale s'exerce-t-elle ?", ["Jusqu'à la majorité ou l'émancipation", "Jusqu'à 16 ans", "Jusqu'à 25 ans", "Toute la vie"], "Jusqu'à ce que l'enfant devienne adulte (majorité ou émancipation)."],
    ["Peut-on déshériter totalement ses enfants en France ?", ["Non, le partage doit être équitable entre frères et sœurs", "Oui", "Oui, par testament", "Oui, chez le notaire"], "Il n'est pas possible de déshériter en totalité ses enfants."],
    ["Les châtiments corporels sur les enfants sont-ils autorisés ?", ["Non, interdits par la loi", "Oui, s'ils sont légers", "Oui, à la maison", "Oui, pour l'éducation"], "Toutes maltraitances physiques, comme l'excision et les châtiments corporels, sont interdites."],
    ["L'autorité parentale peut-elle s'exercer avec violence psychologique ?", ["Non, elle s'exerce sans violences physiques ou psychologiques", "Oui", "Oui, si l'enfant désobéit", "Oui, jusqu'à 12 ans"], "Sans violences physiques ou psychologiques."],
    ["Les parents doivent-ils surveiller l'usage des réseaux sociaux de leur enfant ?", ["Oui", "Non", "Seulement après 15 ans", "Seulement à l'école"], "Ils surveillent relations, déplacements, communications, réseaux sociaux."],
    ["Les parents doivent-ils associer l'enfant aux décisions qui le concernent ?", ["Oui, selon son âge et sa maturité", "Non, jamais", "Seulement après 18 ans", "Seulement pour l'école"], "Selon son âge et son degré de maturité."],
    ["Les enfants handicapés ont-ils droit à la même vie que les autres ?", ["Oui, avec éventuellement un emploi du temps aménagé", "Non", "Seulement dans des écoles spéciales", "Seulement à la maison"], "Ils ont droit à la même vie que les autres."]
  ],
  oral: [
    { q: "Quels sont les droits de l'enfant ?", a: "Selon la Convention internationale des droits de l'enfant signée en 1989 par 196 États à l'ONU, l'enfant a droit à l'égalité, à un nom et une identité, à être soigné et bien nourri, à aller à l'école, à sa vie privée, à être protégé contre la violence et l'exploitation, à s'exprimer et être entendu. Les enfants handicapés ont droit à la même vie que les autres.", k: [["convention"], ["1989"], ["onu", "unicef"], ["egalite"], ["nom", "identite"], ["ecole"], ["soign", "alimentation", "sante"], ["violence", "exploitation"], ["exprimer", "entendu"]] },
    { q: "Qu'est-ce que l'autorité parentale ?", a: "Définie par l'article 371-1 du code civil, c'est un ensemble de droits et devoirs des parents jusqu'à la majorité, pour protéger l'enfant, assurer son éducation, sa sécurité, sa santé, sa vie privée et son bien-être. Elle s'exerce sans violence physique ou psychologique : les châtiments corporels et l'excision sont interdits. Les parents associent l'enfant aux décisions selon sa maturité.", k: [["371-1", "code civil"], ["droits et devoirs"], ["majorite"], ["proteger", "securite", "sante"], ["education"], ["sans violence", "chatiments", "excision"], ["associent", "decisions", "maturite"]] }
  ]
});

L.push({
  id: "p5-12", part: 5, sec: S3, title: "L'éducation – Le numérique et les enfants", page: 75, icon: "🏫", fig: "ecoles",
  body: [
    { h: "L'éducation" },
    "Les parents doivent veiller à l'éducation scolaire, intellectuelle et morale.",
    "L'école (l'instruction) est obligatoire pour les enfants de 3 à 16 ans. Les parents qui ne respectent pas cette obligation peuvent être sanctionnés par une amende, ainsi qu'une peine de prison.",
    { tip: "Les mairies sont compétentes pour gérer les inscriptions des enfants à l'école publique." },
    "Seules les absences pour raisons de santé ou familiales (mariage, enterrement...) sont acceptées par les établissement scolaires.",
    "Les enfants allophones (dont la langue maternelle n'est pas le français) sont accueillis à l'école comme les autres enfants. Ils y apprennent le français mais aussi les autres matières.",
    "Les enfants en situation de handicap peuvent bénéficier d'un emploi du temps aménagé à l'école pour suivre leurs soins.",
    "Les parents d'un élève ont un rôle au sein de la communauté éducative. Ils entretiennent, chaque année scolaire, des relations avec les professeurs, l'administration et l'ensemble des acteurs de l'équipe pédagogique (ATSEM, animateurs périscolaires...) de l'établissement où est scolarisé leur enfant.",
    "De plus, les parents peuvent aussi participer activement en se portant candidat aux élections de représentants de parents d'élèves, ou en rejoignant une association de parents.",
    { h: "Schéma : Les établissements scolaires en France" },
    { ul: [
      "École maternelle : l'école maternelle accueille les enfants au début de l'instruction obligatoire, qui débute à 3 ans.",
      "École élémentaire : l'école élémentaire accueille les enfants scolarisés de 6 à 11 ans.",
      "Collège : le collège est l'établissement de niveau secondaire qui, à l'issue de l'école élémentaire, accueille tous les enfants scolarisés. Ils y suivent quatre années de scolarité.",
      "Lycée : à l'issue du collège, les élèves peuvent poursuivre leur scolarité dans un lycée d'enseignement général, technologique ou dans un lycée professionnel. La scolarité y a lieu en trois ans : la seconde, la première et la terminale."
    ] },
    { tip: "L'école primaire regroupe l'école maternelle et l'école élémentaire (du CP au CM2)." },
    { h: "Le numérique et les enfants" },
    "Les écrans (téléphone, ordinateur, télévision...) sont très présents dans la vie des familles. Les enfants et adolescents les utilisent très tôt, à la maison comme à l'école. Si les écrans peuvent être utiles, trop les regarder peut avoir des conséquences sur la santé physique et mentale des enfants, ainsi que sur leur vie sociale. Les parents doivent ainsi s'assurer du bon usage des écrans fait par leur enfant.",
    "Afin de lutter contre les délits en ligne tels que le cyber-harcèlement, la loi du 7 juillet 2023 a instauré la majorité numérique à 15 ans. Avant cet âge, s'inscrire seul sur les réseaux sociaux n'est donc plus possible.",
    "La citoyenneté numérique, notamment enseignée à l'école, permet d'apprendre à faire un usage efficace des technologies numériques de manière responsable, éthique et sûre."
  ],
  quiz: [
    ["De quel âge à quel âge l'instruction est-elle obligatoire ?", ["De 3 à 16 ans", "De 6 à 16 ans", "De 3 à 18 ans", "De 6 à 14 ans"], "L'école est obligatoire de 3 à 16 ans."],
    ["Que risquent les parents qui ne scolarisent pas leur enfant ?", ["Une amende et une peine de prison", "Rien", "Un avertissement", "La perte du logement"], "Une amende ainsi qu'une peine de prison."],
    ["Qui gère les inscriptions à l'école publique ?", ["Les mairies", "Les préfectures", "Les régions", "Les départements"], "Les mairies."],
    ["Quelles absences sont acceptées à l'école ?", ["Raisons de santé ou familiales (mariage, enterrement…)", "Les vacances anticipées", "Les fêtes d'anniversaire", "Toutes"], "Seules les absences pour raisons de santé ou familiales."],
    ["Qu'est-ce qu'un enfant allophone ?", ["Un enfant dont la langue maternelle n'est pas le français", "Un enfant handicapé", "Un enfant surdoué", "Un enfant déscolarisé"], "Il est accueilli à l'école comme les autres et apprend le français."],
    ["Comment les parents peuvent-ils participer à la vie de l'école ?", ["En étant candidats aux élections de représentants de parents d'élèves ou en rejoignant une association de parents", "En donnant les cours", "En choisissant les professeurs", "En modifiant le programme"], "Élections de représentants ou association de parents."],
    ["Quel âge accueille l'école élémentaire ?", ["De 6 à 11 ans", "De 3 à 6 ans", "De 11 à 15 ans", "De 15 à 18 ans"], "École élémentaire : 6 à 11 ans."],
    ["Combien d'années dure le collège ?", ["4 ans", "3 ans", "5 ans", "2 ans"], "Quatre années de scolarité."],
    ["Combien d'années dure le lycée ?", ["3 ans : seconde, première, terminale", "4 ans", "2 ans", "5 ans"], "Trois ans."],
    ["Que regroupe l'école primaire ?", ["L'école maternelle et l'école élémentaire (du CP au CM2)", "Le collège et le lycée", "Seulement la maternelle", "Le lycée professionnel"], "Maternelle + élémentaire."],
    ["Quels types de lycées existent ?", ["Général, technologique ou professionnel", "Seulement général", "Public uniquement", "Militaire uniquement"], "Lycée d'enseignement général, technologique ou professionnel."],
    ["À quel âge est fixée la majorité numérique ?", ["15 ans", "13 ans", "16 ans", "18 ans"], "Loi du 7 juillet 2023 : majorité numérique à 15 ans."],
    ["Quelle loi a instauré la majorité numérique ?", ["La loi du 7 juillet 2023", "La loi CIAI de 2024", "La loi Évin", "La loi de 1901"], "Loi du 7 juillet 2023."],
    ["Pourquoi la majorité numérique a-t-elle été créée ?", ["Pour lutter contre les délits en ligne comme le cyber-harcèlement", "Pour vendre des téléphones", "Pour interdire internet", "Pour les impôts"], "Lutter contre les délits en ligne tels que le cyber-harcèlement."],
    ["Que permet la citoyenneté numérique ?", ["Un usage responsable, éthique et sûr des technologies numériques", "D'interdire les écrans", "De voter en ligne", "De créer des réseaux sociaux"], "Enseignée à l'école."]
  ],
  oral: [
    { q: "Comment est organisée l'école en France ?", a: "L'instruction est obligatoire de 3 à 16 ans, et l'inscription à l'école publique se fait à la mairie. Il y a l'école maternelle dès 3 ans, l'école élémentaire de 6 à 11 ans du CP au CM2, le collège pendant 4 ans, puis le lycée général, technologique ou professionnel pendant 3 ans : seconde, première, terminale. Seules les absences pour santé ou raisons familiales sont acceptées.", k: [["3", "16"], ["mairie"], ["maternelle"], ["elementaire", "cp", "cm2"], ["college", "4"], ["lycee"], ["seconde", "premiere", "terminale"], ["absences", "sante"]] },
    { q: "Que dit la loi sur les enfants et le numérique ?", a: "Les parents doivent veiller au bon usage des écrans car trop d'écrans nuit à la santé physique, mentale et à la vie sociale. La loi du 7 juillet 2023 fixe la majorité numérique à 15 ans : avant, on ne peut pas s'inscrire seul sur les réseaux sociaux, pour lutter contre le cyber-harcèlement. La citoyenneté numérique est enseignée à l'école.", k: [["ecrans"], ["sante"], ["15 ans", "majorite numerique"], ["2023"], ["reseaux sociaux"], ["cyber-harcelement", "harcelement"], ["citoyennete numerique"]] }
  ]
});

})(window.LESSONS);
