/* ==========================================================================
   3aresli — données de démonstration partagées
   Toutes les catégories sont réelles. Les prestataires, services, tarifs et
   disponibilités ci-dessous sont FICTIFS et servent uniquement à illustrer
   l’interface. Aucun professionnel réel n’est présenté.
   ========================================================================== */

window.ThreeAresliData = (function () {
  "use strict";

  var CATEGORIES = [
    {
      slug: "salles-de-mariage",
      name: "Salles de mariage",
      short: "Espaces de réception, domaine ou salle à privatiser.",
      description:
        "Salles de réception, domaines et espaces à privatiser pour la cérémonie et la fête. Capacité, cadre et formules sont renseignés par chaque professionnel.",
      image: "images/illustration-salles-de-mariage.svg",
      alt: "Illustration d’une salle de réception, arche et lumière dorée"
    },
    {
      slug: "traiteurs",
      name: "Traiteurs",
      short: "Menus, buffets et service pour vos invités.",
      description:
        "Menus, buffets, service à table et options pour les invités. Chaque prestataire précise sa formule et son mode de tarification.",
      image: "images/illustration-traiteurs.svg",
      alt: "Illustration d’un service traiteur avec cloche de présentation"
    },
    {
      slug: "musique-dj",
      name: "Musique et DJ",
      short: "Animation, orchestre et ambiance musicale.",
      description:
        "Groupes, DJ, sonorisation et animation de soirée. Le répertoire, le matériel et la durée sont présentés par le professionnel.",
      image: "images/illustration-musique-dj.svg",
      alt: "Illustration de notes de musique et d’ondes sonores"
    },
    {
      slug: "photographes",
      name: "Photographes",
      short: "Reportage photo de votre journée.",
      description:
        "Reportages, portraits et souvenirs de la journée. Les formules et les livrables sont indiqués lorsque le prestataire les a renseignés.",
      image: "images/illustration-photographes.svg",
      alt: "Illustration d’un appareil photo entouré de motifs décoratifs"
    },
    {
      slug: "decoration",
      name: "Décoration",
      short: "Fleurs, arches et mise en scène des espaces.",
      description:
        "Fleurs, arches, éclairage et mise en scène des espaces. Chaque projet de décoration est présenté selon l’univers du prestataire.",
      image: "images/illustration-decoration.svg",
      alt: "Illustration d’un vase et de fleurs décoratives"
    },
    {
      slug: "maquillage-beaute",
      name: "Maquillage et beauté",
      short: "Soins et mise en beauté des mariés.",
      description:
        "Maquillage, soins et préparation beauté des mariés. Les prestations et les essais sont détaillés par le professionnel.",
      image: "images/illustration-maquillage-beaute.svg",
      alt: "Illustration d’un rouge à lèvres et d’un miroir de maquillage"
    },
    {
      slug: "videastes",
      name: "Vidéastes",
      short: "Film et souvenirs en mouvement.",
      description:
        "Films, teasers et captation des moments forts. Les formats et les durées de livraison sont précisés par le vidéaste.",
      image: "images/illustration-videastes.svg",
      alt: "Illustration d’une caméra vidéo"
    },
    {
      slug: "voitures-de-mariage",
      name: "Voitures de mariage",
      short: "Véhicules pour les déplacements du grand jour.",
      description:
        "Véhicules décorés et transport pour le grand jour. Le modèle, les trajets et les options sont renseignés par le prestataire.",
      image: "images/illustration-voitures-de-mariage.svg",
      alt: "Illustration d’une voiture de mariage ornée d’un cœur"
    },
    {
      slug: "patisseries-gateaux",
      name: "Pâtisseries et gâteaux",
      short: "Pièces montées et douceurs pour la réception.",
      description:
        "Pièces montées, gâteaux et douceurs pour la réception. Les saveurs, les portions et les délais sont précisés par le prestataire.",
      image: "images/illustration-patisseries-gateaux.svg",
      alt: "Illustration d’un gâteau de mariage à étages"
    },
    {
      slug: "robes-de-mariee",
      name: "Robes de mariée",
      short: "Robes, essayages et accompagnement.",
      description:
        "Robes de mariée, essayages et accompagnement. Les collections et les services de retouche sont indiqués par le professionnel.",
      image: "images/illustration-robes-de-mariee.svg",
      alt: "Illustration d’une robe de mariée à la silhouette évasée"
    },
    {
      slug: "coiffeurs",
      name: "Coiffeurs",
      short: "Coiffure, chignon et finitions.",
      description:
        "Coiffure, chignon et finitions pour les mariés. Les essais et les prestations le jour J sont présentés par le professionnel.",
      image: "images/illustration-coiffeurs.svg",
      alt: "Illustration de ciseaux de coiffure et de motifs dorés"
    },
    {
      slug: "autres-services",
      name: "Autres services",
      short: "Faire-part, cérémonie et services complémentaires.",
      description:
        "Faire-part, cérémonie, animation et services complémentaires. Cette catégorie accueille les prestations qui complètent l’organisation du mariage.",
      image: "images/illustration-autres-services.svg",
      alt: "Illustration d’étoiles décoratives dorées"
    }
  ];

  var GOVERNORATES = [
    "Ariana",
    "Béja",
    "Ben Arous",
    "Bizerte",
    "Gabès",
    "Gafsa",
    "Jendouba",
    "Kairouan",
    "Kasserine",
    "Kébili",
    "Le Kef",
    "Mahdia",
    "La Manouba",
    "Médenine",
    "Monastir",
    "Nabeul",
    "Sfax",
    "Sidi Bouzid",
    "Siliana",
    "Sousse",
    "Tataouine",
    "Tozeur",
    "Tunis",
    "Zaghouan"
  ];

  var PRICING_UNITS = [
    { value: "forfait", label: "Forfait" },
    { value: "personne", label: "Par personne" },
    { value: "heure", label: "Par heure" },
    { value: "journee", label: "Par journée" },
    { value: "autre", label: "Autre / sur devis" }
  ];

  var ILLUSTRATIONS = [
    { value: "images/illustration-salles-de-mariage.svg", label: "Salle de réception" },
    { value: "images/illustration-traiteurs.svg", label: "Traiteur" },
    { value: "images/illustration-musique-dj.svg", label: "Musique et DJ" },
    { value: "images/illustration-photographes.svg", label: "Photographe" },
    { value: "images/illustration-decoration.svg", label: "Décoration" },
    { value: "images/illustration-maquillage-beaute.svg", label: "Maquillage et beauté" },
    { value: "images/illustration-videastes.svg", label: "Vidéaste" },
    { value: "images/illustration-voitures-de-mariage.svg", label: "Voiture de mariage" },
    { value: "images/illustration-patisseries-gateaux.svg", label: "Pâtisserie et gâteau" },
    { value: "images/illustration-robes-de-mariee.svg", label: "Robe de mariée" },
    { value: "images/illustration-coiffeurs.svg", label: "Coiffeur" },
    { value: "images/illustration-autres-services.svg", label: "Autres services" }
  ];

  /* Mot de passe commun aux comptes de démonstration documentés.
     Il n’est jamais stocké en clair : le magasin calcule une empreinte. */
  var DEMO_PASSWORD = "Demo1234!";

  var DEMO_ACCOUNTS = [
    {
      role: "client",
      label: "Compte client",
      email: "client.demo@3aresli.tn",
      name: "Amel Démo",
      note: "Pour envoyer et suivre des demandes de réservation."
    },
    {
      role: "prestataire",
      label: "Compte prestataire",
      email: "demo.salles@3aresli.tn",
      name: "Salle Exemple — Les Jardins de Carthage",
      note: "Pour gérer des services et répondre aux demandes reçues."
    },
    {
      role: "prestataire",
      label: "Autre compte prestataire",
      email: "demo.celebrations@3aresli.tn",
      name: "Atelier Exemple — Célébrations",
      note: "Pour tester un prestataire qui propose plusieurs catégories."
    }
  ];

  var DEMO_USERS = [
    {
      id: "usr-demo-client",
      role: "client",
      prenom: "Amel",
      nom: "Démo",
      email: "client.demo@3aresli.tn",
      phone: "",
      weddingDate: "",
      city: "",
      createdAt: "2026-01-05T09:00:00.000Z",
      demo: true
    },
    {
      id: "usr-demo-salle",
      role: "prestataire",
      prenom: "Sami",
      nom: "Démo",
      email: "demo.salles@3aresli.tn",
      phone: "",
      createdAt: "2026-01-05T09:05:00.000Z",
      demo: true
    },
    {
      id: "usr-demo-traiteur",
      role: "prestataire",
      prenom: "Nadia",
      nom: "Démo",
      email: "demo.traiteurs@3aresli.tn",
      phone: "",
      createdAt: "2026-01-05T09:10:00.000Z",
      demo: true
    },
    {
      id: "usr-demo-studio",
      role: "prestataire",
      prenom: "Karim",
      nom: "Démo",
      email: "demo.studio@3aresli.tn",
      phone: "",
      createdAt: "2026-01-05T09:15:00.000Z",
      demo: true
    },
    {
      id: "usr-demo-celebrations",
      role: "prestataire",
      prenom: "Leïla",
      nom: "Démo",
      email: "demo.celebrations@3aresli.tn",
      phone: "",
      createdAt: "2026-01-05T09:20:00.000Z",
      demo: true
    }
  ];

  var DEMO_PROVIDERS = [
    {
      id: "prov-demo-salle",
      userId: "usr-demo-salle",
      businessName: "Salle Exemple — Les Jardins de Carthage",
      description:
        "Fiche de démonstration d’une salle de réception. Cet espace fictif illustre la présentation d’un lieu, de sa capacité et de ses formules. Aucune salle réelle n’est représentée.",
      governorate: "Tunis",
      city: "Tunis",
      zone: "Grand Tunis",
      phone: "",
      published: true,
      demo: true,
      createdAt: "2026-01-06T09:00:00.000Z",
      updatedAt: "2026-01-06T09:00:00.000Z"
    },
    {
      id: "prov-demo-traiteur",
      userId: "usr-demo-traiteur",
      businessName: "Traiteur Exemple — Table & Saveurs",
      description:
        "Fiche de démonstration d’un service traiteur. Les menus, les quantités et les prix affichés sont fictifs et servent uniquement à tester l’interface.",
      governorate: "Ariana",
      city: "Ariana",
      zone: "Ariana et Grand Tunis",
      phone: "",
      published: true,
      demo: true,
      createdAt: "2026-01-06T09:05:00.000Z",
      updatedAt: "2026-01-06T09:05:00.000Z"
    },
    {
      id: "prov-demo-studio",
      userId: "usr-demo-studio",
      businessName: "Studio Exemple — Lumière & Mouvement",
      description:
        "Fiche de démonstration d’un studio photo et vidéo. Les prestations et tarifs sont fictifs ; aucun reportage réel n’est proposé.",
      governorate: "Sfax",
      city: "Sfax",
      zone: "Sfax et centre de la Tunisie",
      phone: "",
      published: true,
      demo: true,
      createdAt: "2026-01-06T09:10:00.000Z",
      updatedAt: "2026-01-06T09:10:00.000Z"
    },
    {
      id: "prov-demo-celebrations",
      userId: "usr-demo-celebrations",
      businessName: "Atelier Exemple — Célébrations",
      description:
        "Fiche de démonstration d’un atelier proposant plusieurs services de mariage. Toutes les prestations sont fictives et clairement identifiées comme exemples.",
      governorate: "Nabeul",
      city: "Nabeul",
      zone: "Cap Bon et Grand Tunis",
      phone: "",
      published: true,
      demo: true,
      createdAt: "2026-01-06T09:15:00.000Z",
      updatedAt: "2026-01-06T09:15:00.000Z"
    }
  ];

  var DEMO_SERVICES = [
    {
      id: "svc-demo-salle-reception",
      providerId: "prov-demo-salle",
      category: "salles-de-mariage",
      title: "Location de salle pour réception",
      description:
        "Exemple de prestation : accès à une salle de réception fictive pour une journée, avec espaces intérieurs et extérieurs à imaginer. La capacité et les options restent à préciser par le professionnel.",
      governorate: "Tunis",
      city: "Tunis",
      zone: "Grand Tunis",
      price: 3200,
      currency: "TND",
      pricingUnit: "forfait",
      availabilityNote: "Disponibilité indicative : nous consulter pour 2027.",
      image: "images/illustration-salles-de-mariage.svg",
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:00:00.000Z",
      updatedAt: "2026-01-07T09:00:00.000Z"
    },
    {
      id: "svc-demo-traiteur-menu",
      providerId: "prov-demo-traiteur",
      category: "traiteurs",
      title: "Menu réception pour 100 invités",
      description:
        "Exemple de formule traiteur : entrées, plat et dessert pour une réception fictive de 100 personnes. Le détail des menus, les allergies et le service restent à confirmer.",
      governorate: "Ariana",
      city: "Ariana",
      zone: "Ariana et Grand Tunis",
      price: 45,
      currency: "TND",
      pricingUnit: "personne",
      availabilityNote: "Dates à confirmer directement avec le prestataire.",
      image: "images/illustration-traiteurs.svg",
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:05:00.000Z",
      updatedAt: "2026-01-07T09:05:00.000Z"
    },
    {
      id: "svc-demo-patisserie-piece",
      providerId: "prov-demo-traiteur",
      category: "patisseries-gateaux",
      title: "Pièce montée et buffet de douceurs",
      description:
        "Exemple de prestation pâtissière : pièce montée fictive et assortiment de douceurs pour la réception. Les saveurs et le nombre de parts ne sont pas renseignés.",
      governorate: "Sousse",
      city: "Sousse",
      zone: "Sousse et Sahel",
      price: null,
      currency: "TND",
      pricingUnit: "forfait",
      availabilityNote: "",
      image: "images/illustration-patisseries-gateaux.svg",
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:10:00.000Z",
      updatedAt: "2026-01-07T09:10:00.000Z"
    },
    {
      id: "svc-demo-photo-reportage",
      providerId: "prov-demo-studio",
      category: "photographes",
      title: "Reportage photo journée complète",
      description:
        "Exemple de reportage photo fictif couvrant la préparation, la cérémonie et la réception. Le nombre de photos livrées et les délais restent à définir avec le prestataire.",
      governorate: "Sfax",
      city: "Sfax",
      zone: "Sfax et centre de la Tunisie",
      price: 1800,
      currency: "TND",
      pricingUnit: "forfait",
      availabilityNote: "Disponibilité indicative : mai 2027.",
      image: "images/illustration-photographes.svg",
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:15:00.000Z",
      updatedAt: "2026-01-07T09:15:00.000Z"
    },
    {
      id: "svc-demo-video-film",
      providerId: "prov-demo-studio",
      category: "videastes",
      title: "Film de mariage et teaser",
      description:
        "Exemple de captation vidéo fictive : film de la journée et teaser court pour les réseaux. Les formats, la durée et les supports de livraison restent à préciser.",
      governorate: "Sfax",
      city: "Sfax",
      zone: "Sfax et centre de la Tunisie",
      price: 2200,
      currency: "TND",
      pricingUnit: "forfait",
      availabilityNote: "",
      image: "images/illustration-videastes.svg",
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:20:00.000Z",
      updatedAt: "2026-01-07T09:20:00.000Z"
    },
    {
      id: "svc-demo-musique-dj",
      providerId: "prov-demo-studio",
      category: "musique-dj",
      title: "Animation DJ et sonorisation",
      description:
        "Exemple d’animation musicale fictive avec DJ et sonorisation pour une soirée de mariage. Le répertoire, la durée et le matériel ne sont pas détaillés.",
      governorate: "Sousse",
      city: "Sousse",
      zone: "Sousse et Sahel",
      price: 950,
      currency: "TND",
      pricingUnit: "forfait",
      availabilityNote: "Disponibilité indicative : août 2027.",
      image: "images/illustration-musique-dj.svg",
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:25:00.000Z",
      updatedAt: "2026-01-07T09:25:00.000Z"
    },
    {
      id: "svc-demo-deco-arche",
      providerId: "prov-demo-celebrations",
      category: "decoration",
      title: "Arche florale et décoration de cérémonie",
      description:
        "Exemple de décor fictif pour une cérémonie : arche florale, composition et mise en place. Les fleurs, les dimensions et l’installation restent à préciser.",
      governorate: "Nabeul",
      city: "Nabeul",
      zone: "Cap Bon et Grand Tunis",
      price: 1400,
      currency: "TND",
      pricingUnit: "forfait",
      availabilityNote: "",
      image: "images/illustration-decoration.svg",
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:30:00.000Z",
      updatedAt: "2026-01-07T09:30:00.000Z"
    },
    {
      id: "svc-demo-beaute-maquillage",
      providerId: "prov-demo-celebrations",
      category: "maquillage-beaute",
      title: "Maquillage mariée et essai",
      description:
        "Exemple de prestation beauté fictive : essai de maquillage et mise en beauté le jour du mariage. Les produits et le nombre d’essais ne sont pas renseignés.",
      governorate: "Monastir",
      city: "Monastir",
      zone: "Monastir et Sahel",
      price: 480,
      currency: "TND",
      pricingUnit: "forfait",
      availabilityNote: "Disponibilité indicative : juin 2027.",
      image: "images/illustration-maquillage-beaute.svg",
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:35:00.000Z",
      updatedAt: "2026-01-07T09:35:00.000Z"
    },
    {
      id: "svc-demo-voiture-cortege",
      providerId: "prov-demo-celebrations",
      category: "voitures-de-mariage",
      title: "Voiture décorée pour le cortège",
      description:
        "Exemple de location fictive d’une voiture décorée pour les déplacements du mariage. Le modèle, la durée et les trajets restent à convenir.",
      governorate: "Ben Arous",
      city: "Ben Arous",
      zone: "Grand Tunis",
      price: 600,
      currency: "TND",
      pricingUnit: "forfait",
      availabilityNote: "",
      image: "images/illustration-voitures-de-mariage.svg",
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:40:00.000Z",
      updatedAt: "2026-01-07T09:40:00.000Z"
    },
    {
      id: "svc-demo-robe-atelier",
      providerId: "prov-demo-celebrations",
      category: "robes-de-mariee",
      title: "Robe de mariée et retouches",
      description:
        "Exemple de prestation fictive en boutique : choix d’une robe de mariée et retouches. Les collections, tailles et conditions de location ne sont pas renseignées.",
      governorate: "Sfax",
      city: "Sfax",
      zone: "Sfax et centre de la Tunisie",
      price: null,
      currency: "TND",
      pricingUnit: "autre",
      availabilityNote: "Essayages sur rendez-vous — disponibilité à confirmer.",
      image: "images/illustration-robes-de-mariee.svg",
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:45:00.000Z",
      updatedAt: "2026-01-07T09:45:00.000Z"
    },
    {
      id: "svc-demo-coiffure-chignon",
      providerId: "prov-demo-celebrations",
      category: "coiffeurs",
      title: "Chignon mariée et finitions",
      description:
        "Exemple de prestation de coiffure fictive : chignon, finitions et tenue de la coiffure. L’essai et le déplacement restent à préciser.",
      governorate: "Tunis",
      city: "Tunis",
      zone: "Grand Tunis",
      price: 350,
      currency: "TND",
      pricingUnit: "forfait",
      availabilityNote: "Disponibilité indicative : juillet 2027.",
      image: "images/illustration-coiffeurs.svg",
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:50:00.000Z",
      updatedAt: "2026-01-07T09:50:00.000Z"
    },
    {
      id: "svc-demo-autres-fairepart",
      providerId: "prov-demo-celebrations",
      category: "autres-services",
      title: "Faire-part et papeterie de mariage",
      description:
        "Exemple de prestation fictive : conception de faire-part et de papeterie pour le mariage. Les quantités, modèles et délais restent à définir.",
      governorate: "Médenine",
      city: "Médenine",
      zone: "Sud tunisien",
      price: null,
      currency: "TND",
      pricingUnit: "autre",
      availabilityNote: "",
      image: "images/illustration-autres-services.svg",
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:55:00.000Z",
      updatedAt: "2026-01-07T09:55:00.000Z"
    }
  ];

  var categoryBySlug = {};
  CATEGORIES.forEach(function (category) {
    categoryBySlug[category.slug] = category;
  });

  return {
    CATEGORIES: CATEGORIES,
    CATEGORY_BY_SLUG: categoryBySlug,
    GOVERNORATES: GOVERNORATES,
    PRICING_UNITS: PRICING_UNITS,
    ILLUSTRATIONS: ILLUSTRATIONS,
    DEMO_PASSWORD: DEMO_PASSWORD,
    DEMO_ACCOUNTS: DEMO_ACCOUNTS,
    DEMO_USERS: DEMO_USERS,
    DEMO_PROVIDERS: DEMO_PROVIDERS,
    DEMO_SERVICES: DEMO_SERVICES,
    DEMO_SEED_VERSION: "2026-11-15-v1"
  };
})();
