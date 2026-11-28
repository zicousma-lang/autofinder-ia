/* Livret du citoyen – Partie 5 (1/2) : La vie quotidienne (pages 61 à 68) */
(function (L) {
var S1 = "I. La vie quotidienne";

L.push({
  id: "p5-1", part: 5, sec: S1, title: "A. Se loger", page: 62, icon: "🏠", fig: "logement",
  body: [
    { h: "1. Devenir propriétaire" },
    "Toute personne peut devenir propriétaire d'un bien immobilier ancien (déjà construit) ou neuf (projet de construction). L'achat d'un bien immobilier doit obligatoirement faire l'objet d'un acte signé chez le notaire.",
    "Pour construire une maison sur un terrain, les propriétaires doivent déposer en mairie une demande de permis de construire.",
    "Les modifications extérieures ou extensions d'un logement sont généralement soumises à déclaration préalable ou à autorisation. Il faut se renseigner auprès de la mairie avant de commencer de tels travaux.",
    "L'accession sociale à la propriété est un type d'acquisition qui permet aux foyers à revenus modestes de devenir propriétaires de leur résidence principale.",
    { h: "2. Être locataire" },
    "En France, 40 % de la population est locataire de son logement. Un peu moins de la moitié de ces logements loués sont des logements publics (sociaux).",
    "Des règles encadrent les conditions dans lesquelles les logements peuvent être loués. Il s'agit soit de la réglementation générale, soit de conditions particulières définies par le contrat de location (bail), par exemple le prix du loyer convenu entre le propriétaire et le locataire.",
    "Le locataire a notamment les droits et obligations suivants :",
    { ul: [
      "Il peut faire des travaux décoratifs dans son logement, comme peindre des murs. Mais s'il veut faire d'autres travaux, il doit demander la permission au propriétaire (article 7 de la loi n°89-462 du 6 juillet 1989) ;",
      "Il peut quitter le logement en respectant une période de préavis, comme indiqué dans le contrat de bail ;",
      "Il doit payer le loyer et les charges (comme l'eau, l'électricité, le chauffage...) ;",
      "S'il ne paie pas le loyer, le propriétaire peut engager une procédure pour obtenir l'expulsion du locataire."
    ] },
    "Le propriétaire a des responsabilités telles qu'offrir un logement décent, c'est-à-dire : sûr, bien entretenu, avec une bonne isolation, et accessible aux personnes handicapées.",
    { h: "3. Le logement social" },
    "Le logement social est un dispositif public permettant d'aider les personnes disposant de ressources modestes à trouver un logement. Ces logements sont appelés aussi HLM (habitations à loyer modéré).",
    "Ces maisons ou appartements sont construits avec l'aide financière de l'État. Ils doivent respecter certaines règles de construction, de gestion et des critères doivent être respectés dans le choix des locataires. En particulier, leurs revenus ne doivent pas dépasser certains seuils (plafonds de ressources). Les loyers sont aussi encadrés par l'État.",
    "Pour obtenir un logement social, il faut faire une demande en déposant un dossier en ligne via le site officiel : https://www.demande-logement-social.gouv.fr."
  ],
  quiz: [
    ["Chez qui doit obligatoirement être signé l'achat d'un bien immobilier ?", ["Chez le notaire", "À la mairie", "À la banque", "Chez l'avocat"], "L'achat doit faire l'objet d'un acte signé chez le notaire."],
    ["Que faut-il demander en mairie pour construire une maison ?", ["Un permis de construire", "Un permis de conduire", "Une carte grise", "Un bail"], "Une demande de permis de construire."],
    ["Qu'est-ce que l'accession sociale à la propriété ?", ["Un dispositif permettant aux foyers modestes de devenir propriétaires de leur résidence principale", "La location d'un HLM", "Un prêt pour une voiture", "L'achat d'une résidence secondaire"], "Pour les foyers à revenus modestes."],
    ["Quelle part de la population est locataire ?", ["40 %", "10 %", "60 %", "80 %"], "40 % de la population est locataire."],
    ["Comment s'appelle le contrat de location ?", ["Le bail", "L'acte notarié", "Le permis", "La quittance"], "Le contrat de location (bail)."],
    ["Un locataire peut-il peindre ses murs sans autorisation ?", ["Oui, ce sont des travaux décoratifs", "Non, jamais", "Seulement en blanc", "Seulement avec un notaire"], "Il peut faire des travaux décoratifs ; pour d'autres travaux, il demande au propriétaire."],
    ["Quelle loi encadre les travaux du locataire (article 7) ?", ["La loi n°89-462 du 6 juillet 1989", "La loi de 1901", "La loi Évin", "La loi de 1905"], "Article 7 de la loi du 6 juillet 1989."],
    ["Que doit respecter un locataire pour quitter son logement ?", ["Une période de préavis", "Rien", "L'accord du maire", "Une durée minimale de 10 ans"], "Une période de préavis, comme indiqué dans le bail."],
    ["Que risque un locataire qui ne paie pas son loyer ?", ["Une procédure d'expulsion", "Rien", "Une simple lettre", "La perte de nationalité"], "Le propriétaire peut engager une procédure d'expulsion."],
    ["Qu'est-ce qu'un logement décent ?", ["Sûr, bien entretenu, bien isolé et accessible aux personnes handicapées", "Un logement neuf", "Un logement de plus de 100 m²", "Un logement avec jardin"], "Le propriétaire doit offrir un logement décent."],
    ["Que signifie HLM ?", ["Habitation à loyer modéré", "Hôtel de location municipale", "Habitat libre de marché", "Hébergement de longue mesure"], "HLM : habitations à loyer modéré."],
    ["Sur quel site demande-t-on un logement social ?", ["demande-logement-social.gouv.fr", "impots.gouv.fr", "service-public.fr uniquement", "leboncoin.fr"], "https://www.demande-logement-social.gouv.fr."],
    ["Quelle condition pour obtenir un logement social ?", ["Ne pas dépasser certains plafonds de ressources", "Être propriétaire", "Être fonctionnaire", "Avoir plus de 60 ans"], "Les revenus ne doivent pas dépasser certains seuils."],
    ["Le locataire doit payer :", ["Le loyer et les charges (eau, électricité, chauffage…)", "Seulement la taxe foncière", "Les travaux de toiture", "Rien"], "Il doit payer le loyer et les charges."]
  ],
  oral: [
    { q: "Quels sont les droits et devoirs d'un locataire ?", a: "Le locataire signe un bail. Il doit payer le loyer et les charges (eau, électricité, chauffage), sinon il risque l'expulsion. Il peut faire des travaux décoratifs, mais doit demander la permission au propriétaire pour les autres travaux. Il peut partir en respectant le préavis. Le propriétaire doit lui offrir un logement décent : sûr, entretenu, isolé et accessible.", k: [["bail"], ["loyer", "charges"], ["expulsion"], ["travaux", "decoratifs", "peindre"], ["permission", "proprietaire"], ["preavis"], ["decent", "sur", "isolation"]] },
    { q: "Comment obtenir un logement social ?", a: "Le logement social, ou HLM, aide les personnes aux ressources modestes. Il est construit avec l'aide de l'État et les loyers sont encadrés. Il faut que ses revenus ne dépassent pas des plafonds de ressources et déposer une demande en ligne sur demande-logement-social.gouv.fr.", k: [["hlm", "loyer modere"], ["modestes", "ressources"], ["plafonds"], ["etat"], ["demande", "en ligne", "dossier"]] }
  ]
});

L.push({
  id: "p5-2", part: 5, sec: S1, title: "B. Se déplacer", page: 63, icon: "🚗", fig: "route",
  body: [
    { h: "1. Le code de la route" },
    "Le code de la route est un ensemble de règles qui s'appliquent à tous ceux qui utilisent l'espace routier. Ces règles s'appliquent partout : sur les routes, les autoroutes, les rues, les boulevards... Il est important que chacun respecte ces règles pour la sécurité de tous.",
    "Pour pouvoir conduire un véhicule motorisé sur la voie publique, il faut un permis de conduire valide et une carte grise (document qui prouve que le véhicule appartient à son propriétaire). Le véhicule doit être assuré et avoir fait l'objet d'un contrôle technique à jour.",
    { h: "Je n'ai pas de handicap, puis-je garer mon véhicule sur une place réservée aux personnes handicapées ?" },
    "Non, ces places sont réservées aux personnes en situation de handicap, titulaires d'une carte « mobilité inclusion ».",
    "Le non-respect du code de la route met la vie des autres personnes en danger. C'est pourquoi des sanctions sont prévues.",
    "Les infractions sont classées en plusieurs catégories, avec des peines en fonction de leur gravité. Par exemple :",
    { ul: [
      "Un dépassement de la vitesse-limite de moins de 20 km/h peut être sanctionné d'une amende de 68 euros et d'un retrait d'un point du permis de conduire ;",
      "Un dépassement de plus de 50 km/h est un délit sanctionné par une peine de 3 mois de prison maximum et par une amende pouvant aller jusqu'à 3 750 euros avec un retrait de 6 points du permis, voire la suspension du permis de conduire."
    ] },
    "Les comportements les plus dangereux sont des délits. Ils sont très sévèrement sanctionnés :",
    { ul: [
      "Conduire avec un taux d'alcool supérieur à 0,8 g/l de sang peut entraîner jusqu'à 3 ans de prison, une amende de 9 000 euros, la saisie du véhicule et l'annulation du permis pendant 5 ans ;",
      "Conduire sans permis peut être puni d'un an de prison et d'une amende de 15 000 euros."
    ] },
    { h: "2. Les transports collectifs" },
    "Les transports collectifs (ou en commun) comme les bus, les autocars, les métros, les trains ou les tramways facilitent la mobilité sur le territoire.",
    "L'utilisation des transports collectifs permet de réduire le nombre de voitures en circulation, et ainsi de réduire la consommation d'énergie et les émissions de gaz polluants. Ces pratiques de mobilité participent à la lutte contre le changement climatique, à l'amélioration de la qualité de l'air et à la réduction des nuisances sonores.",
    "L'usage des transports collectifs est conditionné au paiement d'un titre de transport (ticket, billet...). En cas de non-paiement, la personne concernée peut être sanctionnée par une amende. Cependant, dans certaines villes, les transports sont gratuits."
  ],
  quiz: [
    ["Que faut-il pour conduire un véhicule motorisé ?", ["Un permis valide, une carte grise, une assurance et un contrôle technique à jour", "Seulement un permis", "Seulement une assurance", "Une carte d'identité"], "Permis, carte grise, assurance, contrôle technique."],
    ["Qu'est-ce que la carte grise ?", ["Le document qui prouve que le véhicule appartient à son propriétaire", "Le permis de conduire", "L'attestation d'assurance", "La carte Vitale"], "Elle prouve que le véhicule appartient à son propriétaire."],
    ["Peut-on se garer sur une place handicapé sans handicap ?", ["Non, réservée aux titulaires de la carte « mobilité inclusion »", "Oui, pour 5 minutes", "Oui, la nuit", "Oui, si on a un enfant"], "Non, réservée aux personnes titulaires de la carte « mobilité inclusion »."],
    ["Quelle sanction pour un excès de vitesse de moins de 20 km/h ?", ["68 euros d'amende et retrait d'un point", "3 750 euros et 6 points", "Prison", "Rien"], "Amende de 68 euros et retrait d'un point."],
    ["Un excès de vitesse de plus de 50 km/h est :", ["Un délit : jusqu'à 3 mois de prison, 3 750 euros, retrait de 6 points", "Une simple contravention de 68 euros", "Un crime", "Autorisé sur autoroute"], "Délit : 3 mois de prison max, jusqu'à 3 750 euros, 6 points."],
    ["À partir de quel taux d'alcool la conduite est-elle un délit ?", ["Plus de 0,8 g/l de sang", "0,2 g/l", "1,5 g/l", "Il n'y a pas de limite"], "Plus de 0,8 g/l : jusqu'à 3 ans de prison, 9 000 euros, annulation du permis 5 ans."],
    ["Quelle amende pour conduite avec plus de 0,8 g/l d'alcool ?", ["9 000 euros", "135 euros", "68 euros", "15 000 euros"], "Amende de 9 000 euros."],
    ["Quelle sanction pour conduite sans permis ?", ["Un an de prison et 15 000 euros d'amende", "68 euros", "Retrait d'un point", "Rien"], "Un an de prison et 15 000 euros."],
    ["Pourquoi utiliser les transports collectifs ?", ["Réduire les voitures, l'énergie consommée et la pollution", "Parce que c'est obligatoire", "Parce que c'est toujours gratuit", "Pour éviter les impôts"], "Lutte contre le changement climatique, qualité de l'air, moins de bruit."],
    ["Que risque-t-on sans titre de transport ?", ["Une amende", "La prison", "Rien", "Un retrait de points"], "En cas de non-paiement, une amende."],
    ["Les transports en commun sont-ils toujours payants ?", ["Non, dans certaines villes ils sont gratuits", "Oui, partout", "Non, ils sont gratuits partout", "Seulement le dimanche"], "Dans certaines villes, les transports sont gratuits."],
    ["Pendant combien d'années le permis peut-il être annulé en cas d'alcool au volant (>0,8 g/l) ?", ["5 ans", "1 an", "10 ans", "6 mois"], "Annulation du permis pendant 5 ans."]
  ],
  oral: [
    { q: "Quelles sont les règles pour conduire en France ?", a: "Il faut respecter le code de la route, avoir un permis valide, une carte grise, une assurance et un contrôle technique à jour. Les infractions sont sanctionnées : 68 euros et un point pour un petit excès de vitesse, un délit au-delà de 50 km/h. L'alcool au-delà de 0,8 g/l peut coûter 3 ans de prison et 9 000 euros ; conduire sans permis, un an de prison et 15 000 euros. On ne se gare pas sur une place handicapé sans carte mobilité inclusion.", k: [["code de la route"], ["permis"], ["carte grise"], ["assur"], ["controle technique"], ["vitesse", "68", "point"], ["alcool", "0,8"], ["handicap", "mobilite inclusion"]] }
  ]
});

L.push({
  id: "p5-3", part: 5, sec: S1, title: "C. S'assurer : la responsabilité civile", page: 64, icon: "☂️", fig: "assurance",
  body: [
    "La responsabilité civile est l'obligation de chacun de réparer les dommages matériels, corporels ou moraux que l'on peut causer sans le vouloir à d'autres personnes.",
    "Si un enfant mineur, un animal domestique ou un objet sous votre responsabilité cause un dommage, alors vous pouvez être tenu responsable et votre responsabilité civile est engagée.",
    { tip: "Ces dommages peuvent survenir à tout moment : à son domicile ; en conduisant un véhicule ; dans la vie courante (activités personnelles) ; au travail..." },
    "Il existe différents types d'assurances :",
    { ul: [
      "assurance habitation : protège contre les risques liés à son logement (incendie, dégât des eaux...) ;",
      "assurance véhicule : couvre les accidents pour les véhicules motorisés (thermique, hybride et électrique) ;",
      "assurance scolaire et extra-scolaire : protège les enfants pendant leurs activités à l'école ou à l'extérieur."
    ] },
    "Ces assurances permettent d'indemniser les victimes, personnes blessées ou touchées en cas d'accident."
  ],
  quiz: [
    ["Qu'est-ce que la responsabilité civile ?", ["L'obligation de réparer les dommages que l'on cause sans le vouloir à autrui", "Le droit de vote", "Une peine de prison", "Le devoir de payer ses impôts"], "Réparer les dommages matériels, corporels ou moraux causés sans le vouloir."],
    ["Si votre chien mord quelqu'un, qui est responsable ?", ["Vous, votre responsabilité civile est engagée", "Personne", "La mairie", "Le vétérinaire"], "Un animal domestique sous votre responsabilité engage votre responsabilité civile."],
    ["Quels types de dommages couvre la responsabilité civile ?", ["Matériels, corporels ou moraux", "Seulement matériels", "Seulement corporels", "Aucun"], "Dommages matériels, corporels ou moraux."],
    ["Que couvre l'assurance habitation ?", ["Les risques liés au logement (incendie, dégât des eaux…)", "Les accidents de voiture", "Les activités scolaires", "Les soins médicaux"], "Incendie, dégât des eaux…"],
    ["Que couvre l'assurance scolaire et extra-scolaire ?", ["Les enfants pendant leurs activités à l'école ou à l'extérieur", "Le logement", "La voiture", "Les retraites"], "Elle protège les enfants pendant leurs activités."],
    ["Quels véhicules couvre l'assurance véhicule ?", ["Thermiques, hybrides et électriques", "Seulement les voitures diesel", "Seulement les vélos", "Aucun"], "Véhicules motorisés thermiques, hybrides et électriques."],
    ["À quoi servent les assurances ?", ["À indemniser les victimes en cas d'accident", "À payer ses impôts", "À voter", "À obtenir un logement social"], "Elles permettent d'indemniser les victimes."]
  ],
  oral: [
    { q: "Qu'est-ce que la responsabilité civile et pourquoi s'assurer ?", a: "C'est l'obligation de réparer les dommages matériels, corporels ou moraux qu'on cause sans le vouloir, y compris par son enfant mineur, son animal ou un objet. Cela peut arriver chez soi, en voiture, au travail. Les assurances habitation, véhicule et scolaire permettent d'indemniser les victimes.", k: [["reparer", "dommages"], ["sans le vouloir"], ["enfant", "animal", "objet"], ["habitation"], ["vehicule", "voiture"], ["scolaire"], ["indemniser", "victimes"]] }
  ]
});

L.push({
  id: "p5-4", part: 5, sec: S1, title: "D. Vivre ensemble dans l'espace public", page: 65, icon: "🚭", fig: "tabac",
  body: [
    { h: "1. La consommation de tabac" },
    "La consommation de tabac dans l'espace public est encadrée par des règles strictes visant à protéger la santé de tous.",
    "En particulier, il est interdit de fumer dans les lieux publics fermés ou couverts, ainsi que dans les espaces intérieurs accueillant du public : gares, restaurants, bars, terrasses couvertes... Fumer dans les locaux de son lieu de travail est également interdit.",
    "Fumer dans l'espace public est autorisé. Cependant, depuis le 1er juillet 2025, dans les lieux suivants, il est interdit de fumer pendant les heures ou périodes d'ouverture :",
    { ul: [
      "Parcs et jardins publics ;",
      "Plages bordant des eaux de baignade ;",
      "Abribus ou zones couvertes d'attente des voyageurs ;",
      "Abords des écoles, collèges, lycées et autres lieux destinés à l'accueil, à la formation ou à l'hébergement de mineurs ;",
      "Espaces ouverts et abords des bibliothèques, piscines, stades et installations sportives."
    ] },
    { tip: "Un mégot de cigarette est un déchet qui doit être jeté dans une poubelle, sous peine d'avoir une amende." },
    "Ces mesures proviennent de la loi Évin, votée le 10 janvier 1991 et complétée au fil du temps. Elles permettent de limiter l'exposition des non-fumeurs, notamment les enfants et les personnes fragiles, mais aussi de faciliter le vivre ensemble en limitant les nuisances olfactives.",
    "Le non-respect de cette loi est une infraction puni d'une amende de 135 euros.",
    { h: "2. La consommation d'alcool" },
    "La consommation d'alcool dans l'espace public, comme les rues ou les parcs, est également soumise à des règles.",
    "En fonction des circonstances locales dans certaines villes, la consommation d'alcool peut être interdite par arrêté municipal, dans les rues, les transports en commun, certains parcs... La vente d'alcool peut aussi faire l'objet de restrictions dans certains lieux, à certaines périodes, à certaines heures...",
    "Par ailleurs, il est interdit de vendre de l'alcool aux mineurs de moins de 18 ans.",
    "En cas d'ivresse publique, la personne concernée peut être sanctionnée d'une amende pouvant aller jusqu'à 150 euros.",
    "La publicité en faveur des boissons alcooliques est par ailleurs encadrée par le code de la santé publique.",
    "Ces mesures visent à prévenir les troubles à l'ordre public et à protéger les personnes, qu'elles soient consommatrices ou simples usagers de l'espace public.",
    { h: "3. Autres règles de civisme dans l'espace public" },
    "Afin de maintenir la qualité des espaces publics, quelques règles s'imposent.",
    "Il est interdit de jeter ses déchets en dehors des poubelles. Ce geste peut être puni d'une amende. Les excréments de ses animaux de compagnie (chiens) dans les espaces publics doivent obligatoirement être ramassés sous peine d'être sanctionnés.",
    "Les graffitis et dégradations de biens publics ou privés sont interdits et considérés comme des actes de vandalisme punis par la loi. Le nettoyage, la réparation ou le remplacement des biens endommagés sont un coût pour les collectivités.",
    "Enfin, pour préserver la tranquillité publique, la réglementation prévoit des sanctions en cas de nuisances sonores (musiques fortes, klaxons inutiles, fêtes, rassemblements...)."
  ],
  quiz: [
    ["Peut-on fumer dans un restaurant ou une gare ?", ["Non, c'est interdit dans les lieux publics fermés ou couverts", "Oui", "Oui, en terrasse couverte", "Oui, après 22h"], "Interdit dans les lieux publics fermés ou couverts, y compris terrasses couvertes."],
    ["Depuis quand est-il interdit de fumer dans les parcs, plages, abribus, abords d'écoles ?", ["Depuis le 1er juillet 2025", "Depuis 1991", "Depuis 2007", "Depuis 2017"], "Depuis le 1er juillet 2025, pendant les heures d'ouverture."],
    ["Quelle loi encadre le tabac dans l'espace public ?", ["La loi Évin du 10 janvier 1991", "La loi Veil", "La loi de 1905", "La loi Neuwirth"], "Loi Évin, votée le 10 janvier 1991."],
    ["Quelle amende pour non-respect de la loi Évin ?", ["135 euros", "68 euros", "150 euros", "9 000 euros"], "Amende de 135 euros."],
    ["Que faire d'un mégot de cigarette ?", ["Le jeter dans une poubelle, sinon amende", "Le jeter par terre", "Le jeter dans le caniveau", "Le laisser sur un banc"], "Un mégot est un déchet à jeter dans une poubelle."],
    ["Peut-on vendre de l'alcool à un mineur de 16 ans ?", ["Non, interdit aux moins de 18 ans", "Oui", "Oui, de la bière", "Oui, accompagné"], "Interdit de vendre de l'alcool aux mineurs de moins de 18 ans."],
    ["Quelle amende en cas d'ivresse publique ?", ["Jusqu'à 150 euros", "135 euros", "68 euros", "3 750 euros"], "Jusqu'à 150 euros."],
    ["Qui peut interdire la consommation d'alcool dans certaines rues ?", ["Le maire, par arrêté municipal", "Le Président", "Les commerçants", "Personne"], "Par arrêté municipal selon les circonstances locales."],
    ["Quel code encadre la publicité pour l'alcool ?", ["Le code de la santé publique", "Le code de la route", "Le code civil", "Le code du travail"], "Le code de la santé publique."],
    ["Doit-on ramasser les excréments de son chien sur la voie publique ?", ["Oui, obligatoirement, sous peine de sanction", "Non", "Seulement en ville", "Seulement dans les parcs"], "Obligatoire sous peine d'être sanctionné."],
    ["Les graffitis sur un bien public sont :", ["Des actes de vandalisme punis par la loi", "De l'art autorisé", "Autorisés la nuit", "Une simple incivilité sans sanction"], "Graffitis et dégradations sont des actes de vandalisme punis par la loi."],
    ["Les nuisances sonores (musique forte, klaxons inutiles) sont-elles sanctionnées ?", ["Oui", "Non", "Seulement le dimanche", "Seulement en été"], "La réglementation prévoit des sanctions pour préserver la tranquillité publique."],
    ["Fumer dans les locaux de son lieu de travail est :", ["Interdit", "Autorisé", "Autorisé si le patron accepte", "Autorisé dans son bureau"], "Fumer dans les locaux de son lieu de travail est interdit."]
  ],
  oral: [
    { q: "Où est-il interdit de fumer ?", a: "Dans les lieux publics fermés ou couverts : gares, restaurants, bars, terrasses couvertes, et au travail. Depuis le 1er juillet 2025, aussi dans les parcs et jardins, sur les plages, aux abribus, aux abords des écoles et des lieux pour mineurs, des bibliothèques, piscines et stades. C'est la loi Évin de 1991 ; l'amende est de 135 euros. Les mégots se jettent à la poubelle.", k: [["lieux publics fermes", "couverts", "restaurants", "gares", "bars"], ["travail"], ["parcs", "jardins", "plages", "abribus"], ["ecoles", "mineurs"], ["2025"], ["evin", "1991"], ["135"]] },
    { q: "Quelles règles de civisme faut-il respecter dans l'espace public ?", a: "Ne pas jeter ses déchets ni ses mégots par terre, ramasser les excréments de son chien, ne pas faire de graffitis ni dégrader les biens, ce qui est du vandalisme, éviter les nuisances sonores, respecter les règles sur l'alcool : pas de vente aux mineurs, interdictions par arrêté municipal, amende pour ivresse publique.", k: [["dechets", "poubelle", "megot"], ["chien", "excrements"], ["graffitis", "degradation", "vandalisme"], ["bruit", "nuisances sonores", "tranquillite"], ["alcool", "ivresse", "mineurs"]] }
  ]
});

L.push({
  id: "p5-5", part: 5, sec: S1, title: "E. Préserver l'environnement", page: 66, icon: "♻️", fig: "ecologie",
  body: [
    "Les enjeux environnementaux comme le changement climatique ou la protection de la nature nous concernent tous. Au-delà des actions portées par le gouvernement ainsi que par les collectivités et les associations, chacun peut et doit contribuer à la préservation de la planète pour les générations futures.",
    { h: "1. Réduire ses déchets" },
    "Chaque année, un Français produit environ 500 kg de déchets. La réduction de ces déchets est un enjeu important.",
    "En France, la collecte des déchets ainsi que la collecte des ordures ménagères sont organisées par les collectivités locales avec des mesures de tri qui s'imposent à tous. Elles peuvent varier selon les territoires. Depuis 2024, le tri des déchets verts et alimentaires (destinés au compostage) est obligatoire pour les particuliers et les professionnels.",
    { tip: "Les sacs plastiques à usage unique et non recyclables sont interdits en France depuis janvier 2017." },
    "Il est important de prendre connaissance des mesures de tri prévues dans la commune où l'on habite et de les appliquer.",
    "Des déchèteries sont présentes dans chaque territoire afin de permettre à tout le monde d'y déposer des appareils électroménagers, des encombrants ainsi que des déchets verts.",
    "Les dépôts sauvages de déchets (fait de jeter des déchets dans la rue ou dans la nature en dehors des dispositifs de collecte prévus) sont interdits par la loi. Il s'agit d'une infraction pouvant être punie d'une amende.",
    { h: "2. Limiter sa consommation d'énergie" },
    "La consommation d'énergie a un impact significatif sur l'environnement, principalement à travers les émissions de gaz à effet de serre (GES).",
    "Des gestes simples permettent de réduire cet impact et également ses factures. Les gestes les plus efficaces au quotidien sont :",
    { ul: [
      "régler son chauffage à 19°C maximum,",
      "régler son chauffe-eau à 55°C et rester moins longtemps sous la douche,",
      "éteindre tous ses appareils en marche ou en veille quand ils ne sont pas utilisés,",
      "utiliser les appareils électriques en dehors des heures de pointe,",
      "installer un thermostat programmable."
    ] },
    { h: "3. Se déplacer de manière écologique" },
    "Le secteur des transports représente 34 % des émissions de dioxyde de carbone (CO₂) en France, dont près de la moitié provient des véhicules des particuliers.",
    "Pour réduire cet impact, chacun peut choisir des moyens de transport plus écologiques. Les transports en commun sont de bonnes alternatives à la voiture individuelle, surtout pour des déplacements en ville. La marche ou le vélo sont à privilégier pour les trajets courts.",
    "Si on utilise sa voiture, il est conseillé d'adopter une conduite souple (rouler et accélérer doucement) pour économiser du carburant et de faire du covoiturage. Le choix d'un véhicule propre ainsi qu'un entretien régulier (pneus gonflés, vidange) permettent également de diminuer la consommation et la pollution."
  ],
  quiz: [
    ["Combien de déchets un Français produit-il par an ?", ["Environ 500 kg", "50 kg", "5 tonnes", "100 kg"], "Environ 500 kg de déchets par an."],
    ["Qui organise la collecte des déchets ?", ["Les collectivités locales", "L'État directement", "Les associations", "L'Union européenne"], "Organisée par les collectivités locales avec des mesures de tri."],
    ["Depuis quand le tri des déchets verts et alimentaires est-il obligatoire ?", ["Depuis 2024", "Depuis 2017", "Depuis 2004", "Depuis 1991"], "Depuis 2024, pour les particuliers et les professionnels."],
    ["Depuis quand les sacs plastiques à usage unique sont-ils interdits ?", ["Janvier 2017", "2024", "2004", "2010"], "Depuis janvier 2017."],
    ["Où déposer un vieux frigo ou des encombrants ?", ["À la déchèterie", "Dans la rue", "Dans la poubelle classique", "Dans la nature"], "Les déchèteries accueillent électroménager, encombrants, déchets verts."],
    ["Les dépôts sauvages de déchets sont-ils autorisés ?", ["Non, c'est une infraction punie d'une amende", "Oui, la nuit", "Oui, en forêt", "Oui, s'ils sont biodégradables"], "Interdits par la loi, punis d'une amende."],
    ["À quelle température maximum régler son chauffage ?", ["19°C", "22°C", "25°C", "16°C"], "19°C maximum."],
    ["À quelle température régler son chauffe-eau ?", ["55°C", "80°C", "40°C", "100°C"], "55°C."],
    ["Quelle part des émissions de CO₂ provient des transports en France ?", ["34 %", "10 %", "50 %", "75 %"], "34 % des émissions de CO₂."],
    ["Que privilégier pour les trajets courts ?", ["La marche ou le vélo", "La voiture", "L'avion", "Le taxi"], "La marche ou le vélo."],
    ["Qu'est-ce qu'une conduite souple ?", ["Rouler et accélérer doucement", "Rouler vite", "Freiner fort", "Klaxonner"], "Rouler et accélérer doucement pour économiser du carburant."],
    ["Lequel est un geste efficace pour économiser l'énergie ?", ["Éteindre les appareils en veille", "Laisser la lumière allumée", "Chauffer à 25°C", "Prendre de longues douches"], "Éteindre les appareils en marche ou en veille quand inutilisés."],
    ["Que signifie GES ?", ["Gaz à effet de serre", "Gestion de l'énergie solaire", "Groupe environnemental solidaire", "Gaz économique standard"], "Gaz à effet de serre."]
  ],
  oral: [
    { q: "Quels gestes faites-vous pour protéger l'environnement ?", a: "Je trie mes déchets selon les règles de ma commune, y compris les déchets alimentaires depuis 2024, j'emmène les encombrants à la déchèterie et je ne fais pas de dépôt sauvage. Je chauffe à 19°C maximum, règle le chauffe-eau à 55°C, éteins les appareils en veille. Je prends les transports en commun, le vélo ou je marche, et je fais du covoiturage avec une conduite souple.", k: [["tri", "trier"], ["dechets"], ["decheterie", "encombrants"], ["19"], ["chauffe-eau", "55", "douche"], ["veille", "eteindre"], ["transports en commun", "velo", "marche"], ["covoiturage", "conduite souple"]] }
  ]
});

L.push({
  id: "p5-6", part: 5, sec: S1, title: "F. La santé", page: 68, icon: "🏥", fig: "sante",
  body: [
    "En 1945, à la Libération, la volonté de solidarité nationale a conduit à la création de la Sécurité sociale.",
    "Pour financer ce système, les employeurs, les salariés, les travailleurs indépendants paient des cotisations. Ces cotisations, combinées à des impôts, permettent de financer la sécurité sociale.",
    "Ce système de Sécurité sociale représente le principe de solidarité et donc de fraternité.",
    "Toute personne vivant en France peut consulter un médecin, aller à l'hôpital ou se rendre en pharmacie.",
    "Tous les résidents en France ont l'obligation d'être inscrits à l'Assurance Maladie (branche de la Sécurité sociale) selon leur situation et dans les conditions fixées par la loi.",
    "Afin de justifier les droits à l'Assurance Maladie, chaque personne assurée reçoit une carte « Vitale ». Le remboursement des frais de santé est effectué par la Caisse primaire d'assurance maladie (CPAM).",
    "Dans certains cas, les professionnels de santé pratiquent le tiers payant lors des consultations, ce qui permet aux patients de ne pas avancer la part remboursée par l'Assurance Maladie.",
    "Parfois, les soins ne sont pas entièrement pris en charge par la Sécurité sociale. Toute personne peut donc souscrire à une mutuelle complémentaire de santé, qui aide à payer les frais restants. Les employeurs ont l'obligation de proposer une couverture complémentaire santé collective à l'ensemble de leurs salariés (sauf exceptions).",
    "Enfin, les personnels de santé ont obligation de garder secrètes les informations médicales d'un patient. Il s'agit du principe de confidentialité dans le domaine de la santé.",
    { note: "Illustration : carte « Vitale »." }
  ],
  quiz: [
    ["Quand la Sécurité sociale a-t-elle été créée ?", ["En 1945, à la Libération", "En 1789", "En 1905", "En 1958"], "En 1945, à la Libération, par volonté de solidarité nationale."],
    ["Qui finance la Sécurité sociale ?", ["Employeurs, salariés, indépendants (cotisations) et impôts", "Seulement l'État", "Seulement les malades", "L'Union européenne"], "Cotisations des employeurs, salariés, indépendants, combinées à des impôts."],
    ["Quel principe représente la Sécurité sociale ?", ["La solidarité et donc la fraternité", "La laïcité", "L'indivisibilité", "La liberté d'expression"], "Le principe de solidarité et donc de fraternité."],
    ["L'inscription à l'Assurance Maladie est-elle obligatoire pour les résidents ?", ["Oui", "Non", "Seulement pour les Français", "Seulement pour les salariés"], "Tous les résidents ont l'obligation d'être inscrits."],
    ["Quelle carte justifie les droits à l'Assurance Maladie ?", ["La carte Vitale", "La carte grise", "La carte d'électeur", "La carte mobilité inclusion"], "La carte « Vitale »."],
    ["Qui rembourse les frais de santé ?", ["La Caisse primaire d'assurance maladie (CPAM)", "La mairie", "La préfecture", "La CAF"], "La CPAM."],
    ["Qu'est-ce que le tiers payant ?", ["Le patient n'avance pas la part remboursée par l'Assurance Maladie", "Un médecin remplaçant", "Une mutuelle obligatoire", "Une amende"], "Il permet de ne pas avancer la part remboursée."],
    ["À quoi sert une mutuelle ?", ["À payer les frais de santé restants non pris en charge par la Sécurité sociale", "À remplacer la Sécurité sociale", "À payer le loyer", "À obtenir un permis"], "Complémentaire santé qui aide à payer les frais restants."],
    ["Les employeurs doivent-ils proposer une complémentaire santé ?", ["Oui, une couverture collective à tous les salariés (sauf exceptions)", "Non", "Seulement aux cadres", "Seulement dans le public"], "Obligation de proposer une couverture complémentaire santé collective."],
    ["Les informations médicales d'un patient peuvent-elles être divulguées ?", ["Non, principe de confidentialité", "Oui, à l'employeur", "Oui, aux voisins", "Oui, sur internet"], "Les personnels de santé doivent garder le secret."],
    ["Qui peut consulter un médecin en France ?", ["Toute personne vivant en France", "Seulement les Français", "Seulement les salariés", "Seulement les majeurs"], "Toute personne vivant en France."]
  ],
  oral: [
    { q: "Comment fonctionne le système de santé en France ?", a: "La Sécurité sociale a été créée en 1945 par solidarité nationale. Elle est financée par les cotisations des employeurs, salariés et indépendants et par les impôts. Tous les résidents doivent être inscrits à l'Assurance Maladie et reçoivent une carte Vitale ; la CPAM rembourse les soins, parfois avec le tiers payant. Une mutuelle paie le reste ; l'employeur doit en proposer une. Le secret médical protège les patients.", k: [["securite sociale"], ["1945"], ["cotisations", "impots"], ["assurance maladie"], ["vitale"], ["cpam", "rembourse"], ["mutuelle", "complementaire"], ["tiers payant", "confidentialite", "secret"]] }
  ]
});

})(window.LESSONS);
