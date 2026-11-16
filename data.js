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
      label: "Prestataire — salles",
      email: "demo.salles@3aresli.tn",
      name: "Salle Exemple — Les Jardins de Carthage",
      note: "Pour gérer un profil, des services et les demandes reçues."
    },
    {
      role: "prestataire",
      label: "Prestataire — décoration",
      email: "demo.celebrations@3aresli.tn",
      name: "Atelier Exemple — Célébrations",
      note: "Pour gérer un profil, des services et les demandes reçues."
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
      createdAt: "2026-01-05T09:06:00.000Z",
      demo: true
    },
    {
      id: "usr-demo-musique",
      role: "prestataire",
      prenom: "Walid",
      nom: "Démo",
      email: "demo.musique@3aresli.tn",
      phone: "",
      createdAt: "2026-01-05T09:07:00.000Z",
      demo: true
    },
    {
      id: "usr-demo-studio",
      role: "prestataire",
      prenom: "Karim",
      nom: "Démo",
      email: "demo.studio@3aresli.tn",
      phone: "",
      createdAt: "2026-01-05T09:08:00.000Z",
      demo: true
    },
    {
      id: "usr-demo-celebrations",
      role: "prestataire",
      prenom: "Leïla",
      nom: "Démo",
      email: "demo.celebrations@3aresli.tn",
      phone: "",
      createdAt: "2026-01-05T09:09:00.000Z",
      demo: true
    },
    {
      id: "usr-demo-beaute",
      role: "prestataire",
      prenom: "Sonia",
      nom: "Démo",
      email: "demo.beaute@3aresli.tn",
      phone: "",
      createdAt: "2026-01-05T09:10:00.000Z",
      demo: true
    },
    {
      id: "usr-demo-video",
      role: "prestataire",
      prenom: "Anis",
      nom: "Démo",
      email: "demo.video@3aresli.tn",
      phone: "",
      createdAt: "2026-01-05T09:11:00.000Z",
      demo: true
    },
    {
      id: "usr-demo-voitures",
      role: "prestataire",
      prenom: "Hatem",
      nom: "Démo",
      email: "demo.voitures@3aresli.tn",
      phone: "",
      createdAt: "2026-01-05T09:12:00.000Z",
      demo: true
    },
    {
      id: "usr-demo-patisserie",
      role: "prestataire",
      prenom: "Mouna",
      nom: "Démo",
      email: "demo.patisserie@3aresli.tn",
      phone: "",
      createdAt: "2026-01-05T09:13:00.000Z",
      demo: true
    },
    {
      id: "usr-demo-robes",
      role: "prestataire",
      prenom: "Rim",
      nom: "Démo",
      email: "demo.robes@3aresli.tn",
      phone: "",
      createdAt: "2026-01-05T09:14:00.000Z",
      demo: true
    },
    {
      id: "usr-demo-coiffure",
      role: "prestataire",
      prenom: "Ines",
      nom: "Démo",
      email: "demo.coiffure@3aresli.tn",
      phone: "",
      createdAt: "2026-01-05T09:15:00.000Z",
      demo: true
    },
    {
      id: "usr-demo-autres",
      role: "prestataire",
      prenom: "Yosra",
      nom: "Démo",
      email: "demo.autres@3aresli.tn",
      phone: "",
      createdAt: "2026-01-05T09:16:00.000Z",
      demo: true
    }
  ];

  var DEMO_PROVIDERS = [
    {
      id: "prov-demo-salle",
      userId: "usr-demo-salle",
      businessName: "Salle Exemple — Les Jardins de Carthage",
      description: "Fiche de démonstration d’une salle de réception. Cet espace fictif illustre la présentation d’un lieu, de sa capacité et de ses formules.",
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
      description: "Fiche de démonstration d’un service traiteur. Les menus, les quantités et les prix affichés sont fictifs.",
      governorate: "Ariana",
      city: "Ariana",
      zone: "Ariana et Grand Tunis",
      phone: "",
      published: true,
      demo: true,
      createdAt: "2026-01-06T09:00:00.000Z",
      updatedAt: "2026-01-06T09:00:00.000Z"
    },
    {
      id: "prov-demo-musique",
      userId: "usr-demo-musique",
      businessName: "Studio Exemple — Nuits de Sousse",
      description: "Fiche de démonstration d’un service de musique et d’animation. Le matériel et les répertoires décrits sont fictifs.",
      governorate: "Sousse",
      city: "Sousse",
      zone: "Sousse et Sahel",
      phone: "",
      published: true,
      demo: true,
      createdAt: "2026-01-06T09:00:00.000Z",
      updatedAt: "2026-01-06T09:00:00.000Z"
    },
    {
      id: "prov-demo-photo",
      userId: "usr-demo-studio",
      businessName: "Studio Exemple — Lumière & Mouvement",
      description: "Fiche de démonstration d’un studio photo. Les prestations et tarifs sont fictifs ; aucun reportage réel n’est proposé.",
      governorate: "Sfax",
      city: "Sfax",
      zone: "Sfax et centre de la Tunisie",
      phone: "",
      published: true,
      demo: true,
      createdAt: "2026-01-06T09:00:00.000Z",
      updatedAt: "2026-01-06T09:00:00.000Z"
    },
    {
      id: "prov-demo-deco",
      userId: "usr-demo-celebrations",
      businessName: "Atelier Exemple — Célébrations",
      description: "Fiche de démonstration d’un atelier de décoration. Les décors et installations décrits sont fictifs.",
      governorate: "Nabeul",
      city: "Nabeul",
      zone: "Cap Bon et Grand Tunis",
      phone: "",
      published: true,
      demo: true,
      createdAt: "2026-01-06T09:00:00.000Z",
      updatedAt: "2026-01-06T09:00:00.000Z"
    },
    {
      id: "prov-demo-beaute",
      userId: "usr-demo-beaute",
      businessName: "Atelier Exemple — Éclat de Tunis",
      description: "Fiche de démonstration d’un atelier beauté. Les prestations décrites sont fictives.",
      governorate: "Monastir",
      city: "Monastir",
      zone: "Monastir et Sahel",
      phone: "",
      published: true,
      demo: true,
      createdAt: "2026-01-06T09:00:00.000Z",
      updatedAt: "2026-01-06T09:00:00.000Z"
    },
    {
      id: "prov-demo-video",
      userId: "usr-demo-video",
      businessName: "Studio Exemple — Regard Filmé",
      description: "Fiche de démonstration d’un service vidéo. Les formats et délais annoncés sont fictifs.",
      governorate: "Sfax",
      city: "Sfax",
      zone: "Sfax et centre de la Tunisie",
      phone: "",
      published: true,
      demo: true,
      createdAt: "2026-01-06T09:00:00.000Z",
      updatedAt: "2026-01-06T09:00:00.000Z"
    },
    {
      id: "prov-demo-voitures",
      userId: "usr-demo-voitures",
      businessName: "Prestige Exemple — Cortèges de Tunis",
      description: "Fiche de démonstration d’un service de voitures de mariage. Les modèles et tarifs sont fictifs.",
      governorate: "Ben Arous",
      city: "Ben Arous",
      zone: "Grand Tunis",
      phone: "",
      published: true,
      demo: true,
      createdAt: "2026-01-06T09:00:00.000Z",
      updatedAt: "2026-01-06T09:00:00.000Z"
    },
    {
      id: "prov-demo-patisserie",
      userId: "usr-demo-patisserie",
      businessName: "Pâtisserie Exemple — Douceurs de Nabeul",
      description: "Fiche de démonstration d’une pâtisserie. Les gâteaux et quantités décrits sont fictifs.",
      governorate: "Nabeul",
      city: "Nabeul",
      zone: "Cap Bon et Grand Tunis",
      phone: "",
      published: true,
      demo: true,
      createdAt: "2026-01-06T09:00:00.000Z",
      updatedAt: "2026-01-06T09:00:00.000Z"
    },
    {
      id: "prov-demo-robes",
      userId: "usr-demo-robes",
      businessName: "Atelier Exemple — Robes de Sfax",
      description: "Fiche de démonstration d’un atelier de robes. Les collections et conditions sont fictives.",
      governorate: "Sfax",
      city: "Sfax",
      zone: "Sfax et centre de la Tunisie",
      phone: "",
      published: true,
      demo: true,
      createdAt: "2026-01-06T09:00:00.000Z",
      updatedAt: "2026-01-06T09:00:00.000Z"
    },
    {
      id: "prov-demo-coiffure",
      userId: "usr-demo-coiffure",
      businessName: "Salon Exemple — Coiffure & Chignon",
      description: "Fiche de démonstration d’un salon de coiffure. Les prestations décrites sont fictives.",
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
      id: "prov-demo-autres",
      userId: "usr-demo-autres",
      businessName: "Atelier Exemple — Papeterie & Détails",
      description: "Fiche de démonstration d’un atelier de papeterie et d’animation. Les prestations sont fictives.",
      governorate: "Médenine",
      city: "Médenine",
      zone: "Sud tunisien",
      phone: "",
      published: true,
      demo: true,
      createdAt: "2026-01-06T09:00:00.000Z",
      updatedAt: "2026-01-06T09:00:00.000Z"
    }
  ];

  var DEMO_SERVICES = [
    {
      id: "svc-demo-salle",
      providerId: "prov-demo-salle",
      category: "salles-de-mariage",
      title: "Salle de réception pour 200 invités",
      description: "Exemple de prestation : location d’une salle de réception fictive de 200 places, avec espace cérémonie et piste de danse. Le plan de table et les options restent à préciser.",
      governorate: "Tunis",
      city: "Tunis",
      zone: "Grand Tunis",
      price: 3200,
      currency: "TND",
      pricingUnit: "forfait",
      availabilityNote: "Disponibilité indicative : nous consulter pour 2027.",
      image: "images/illustration-salles-de-mariage.svg",
      rating: 4.7,
      reviewCount: 3,
      reviews: [
        {
          author: "Amira",
          city: "Tunis",
          date: "2026-01-18",
          rating: 5,
          text: "Salle magnifique et très bien entretenue. L’équipe a préparé la réception exactement comme nous l’avions imaginée."
        },
        {
          author: "Yassine",
          city: "Ariana",
          date: "2026-02-07",
          rating: 5,
          text: "Grande capacité et parking pratique pour les invités. La coordination du jour J nous a beaucoup aidés."
        },
        {
          author: "Salma",
          city: "Ben Arous",
          date: "2026-03-22",
          rating: 4,
          text: "Très belle lumière en fin de journée. Un peu d’attente à l’installation, mais le résultat était là."
        }
      ],
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:00:00.000Z",
      updatedAt: "2026-01-07T09:00:00.000Z"
    },
    {
      id: "svc-demo-salle-2",
      providerId: "prov-demo-salle",
      category: "salles-de-mariage",
      title: "Domaine avec jardin et piscine",
      description: "Exemple de domaine fictif pour une réception en extérieur : jardin, terrasse et piscine. La capacité exacte et les contraintes météo sont à convenir.",
      governorate: "Tunis",
      city: "Tunis",
      zone: "Grand Tunis",
      price: 5500,
      currency: "TND",
      pricingUnit: "forfait",
      availabilityNote: "",
      image: "images/illustration-salles-de-mariage-2.svg",
      rating: 4.7,
      reviewCount: 3,
      reviews: [
        {
          author: "Yassine",
          city: "Ariana",
          date: "2026-02-07",
          rating: 5,
          text: "Grande capacité et parking pratique pour les invités. La coordination du jour J nous a beaucoup aidés."
        },
        {
          author: "Salma",
          city: "Ben Arous",
          date: "2026-03-22",
          rating: 4,
          text: "Très belle lumière en fin de journée. Un peu d’attente à l’installation, mais le résultat était là."
        },
        {
          author: "Mehdi",
          city: "Nabeul",
          date: "2026-04-11",
          rating: 5,
          text: "Espace extérieur parfait pour la cérémonie. Les délais ont été respectés du début à la fin."
        }
      ],
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:01:00.000Z",
      updatedAt: "2026-01-07T09:01:00.000Z"
    },
    {
      id: "svc-demo-salle-3",
      providerId: "prov-demo-salle",
      category: "salles-de-mariage",
      title: "Salle intimiste pour 80 invités",
      description: "Exemple de salle fictive de 80 places, pensée pour un dîner de mariage resserré. Le mobilier et la décoration sont à confirmer avec le prestataire.",
      governorate: "Tunis",
      city: "Tunis",
      zone: "Grand Tunis",
      price: 1800,
      currency: "TND",
      pricingUnit: "forfait",
      availabilityNote: "Disponibilité indicative : printemps 2027.",
      image: "images/illustration-salles-de-mariage-3.svg",
      rating: 4.3,
      reviewCount: 3,
      reviews: [
        {
          author: "Salma",
          city: "Ben Arous",
          date: "2026-03-22",
          rating: 4,
          text: "Très belle lumière en fin de journée. Un peu d’attente à l’installation, mais le résultat était là."
        },
        {
          author: "Mehdi",
          city: "Nabeul",
          date: "2026-04-11",
          rating: 5,
          text: "Espace extérieur parfait pour la cérémonie. Les délais ont été respectés du début à la fin."
        },
        {
          author: "Rania",
          city: "Sousse",
          date: "2026-05-03",
          rating: 4,
          text: "Bon rapport qualité-prix pour la région. Nous avons apprécié la disponibilité de l’équipe."
        }
      ],
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:02:00.000Z",
      updatedAt: "2026-01-07T09:02:00.000Z"
    },
    {
      id: "svc-demo-traiteur",
      providerId: "prov-demo-traiteur",
      category: "traiteurs",
      title: "Menu traditionnel tunisien",
      description: "Exemple de formule traiteur fictive : entrées, plat traditionnel et dessert pour une réception de 100 personnes. Le détail des menus et les allergies restent à confirmer.",
      governorate: "Ariana",
      city: "Ariana",
      zone: "Ariana et Grand Tunis",
      price: 45,
      currency: "TND",
      pricingUnit: "personne",
      availabilityNote: "Dates à confirmer directement avec le prestataire.",
      image: "images/illustration-traiteurs.svg",
      rating: 4.7,
      reviewCount: 3,
      reviews: [
        {
          author: "Karim",
          city: "Tunis",
          date: "2026-02-07",
          rating: 5,
          text: "Menu généreux et service fluide pour 180 invités. Les plats traditionnels ont beaucoup plu."
        },
        {
          author: "Ines",
          city: "Ariana",
          date: "2026-03-22",
          rating: 5,
          text: "Présentation soignée et équipe discrète. Nous avons reçu des compliments toute la soirée."
        },
        {
          author: "Nizar",
          city: "Sfax",
          date: "2026-04-11",
          rating: 4,
          text: "Bonne variété de buffets, y compris des options végétariennes."
        }
      ],
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:03:00.000Z",
      updatedAt: "2026-01-07T09:03:00.000Z"
    },
    {
      id: "svc-demo-traiteur-2",
      providerId: "prov-demo-traiteur",
      category: "traiteurs",
      title: "Buffet méditerranéen",
      description: "Exemple de buffet fictif avec mezzés, grillades et salades, servi en continu. Le nombre de pièces par personne et le service sont à préciser.",
      governorate: "Ariana",
      city: "Ariana",
      zone: "Ariana et Grand Tunis",
      price: 55,
      currency: "TND",
      pricingUnit: "personne",
      availabilityNote: "",
      image: "images/illustration-traiteurs-2.svg",
      rating: 4.3,
      reviewCount: 3,
      reviews: [
        {
          author: "Ines",
          city: "Ariana",
          date: "2026-03-22",
          rating: 5,
          text: "Présentation soignée et équipe discrète. Nous avons reçu des compliments toute la soirée."
        },
        {
          author: "Nizar",
          city: "Sfax",
          date: "2026-04-11",
          rating: 4,
          text: "Bonne variété de buffets, y compris des options végétariennes."
        },
        {
          author: "Farah",
          city: "Sousse",
          date: "2026-05-03",
          rating: 4,
          text: "Le service à table était bien rythmé. Une petite attente sur le dessert."
        }
      ],
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:04:00.000Z",
      updatedAt: "2026-01-07T09:04:00.000Z"
    },
    {
      id: "svc-demo-traiteur-3",
      providerId: "prov-demo-traiteur",
      category: "traiteurs",
      title: "Service gastronomique à table",
      description: "Exemple de menu fictif en service à table, en trois plats, avec option végétarienne. La vaisselle et le personnel de salle sont inclus dans la formule indicative.",
      governorate: "Ariana",
      city: "Ariana",
      zone: "Ariana et Grand Tunis",
      price: 85,
      currency: "TND",
      pricingUnit: "personne",
      availabilityNote: "Disponibilité indicative : automne 2027.",
      image: "images/illustration-traiteurs-3.svg",
      rating: 4.3,
      reviewCount: 3,
      reviews: [
        {
          author: "Nizar",
          city: "Sfax",
          date: "2026-04-11",
          rating: 4,
          text: "Bonne variété de buffets, y compris des options végétariennes."
        },
        {
          author: "Farah",
          city: "Sousse",
          date: "2026-05-03",
          rating: 4,
          text: "Le service à table était bien rythmé. Une petite attente sur le dessert."
        },
        {
          author: "Bilel",
          city: "Monastir",
          date: "2026-01-18",
          rating: 5,
          text: "Très bon contact dès le devis. Les quantités étaient justes, sans gaspillage."
        }
      ],
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:05:00.000Z",
      updatedAt: "2026-01-07T09:05:00.000Z"
    },
    {
      id: "svc-demo-musique",
      providerId: "prov-demo-musique",
      category: "musique-dj",
      title: "DJ et sonorisation de soirée",
      description: "Exemple d’animation fictive avec DJ, sonorisation et éclairage pour une soirée de mariage. Le répertoire et la durée exacte restent à convenir.",
      governorate: "Sousse",
      city: "Sousse",
      zone: "Sousse et Sahel",
      price: 1200,
      currency: "TND",
      pricingUnit: "forfait",
      availabilityNote: "Disponibilité indicative : août 2027.",
      image: "images/illustration-musique-dj.svg",
      rating: 4.7,
      reviewCount: 3,
      reviews: [
        {
          author: "Mariem",
          city: "Tunis",
          date: "2026-03-22",
          rating: 5,
          text: "Ambiance parfaite du début à la fin. Le DJ a su adapter la playlist à tous les âges."
        },
        {
          author: "Hatem",
          city: "Sousse",
          date: "2026-04-11",
          rating: 5,
          text: "Sonorisation claire et matériel impeccable. La piste n’a pas désempli."
        },
        {
          author: "Sirine",
          city: "Nabeul",
          date: "2026-05-03",
          rating: 4,
          text: "Groupe très professionnel, avec de beaux moments en live."
        }
      ],
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:06:00.000Z",
      updatedAt: "2026-01-07T09:06:00.000Z"
    },
    {
      id: "svc-demo-musique-2",
      providerId: "prov-demo-musique",
      category: "musique-dj",
      title: "Orchestre live et animation",
      description: "Exemple de formation fictive de six musiciens pour la réception, avec animation des danses. La composition et le répertoire sont à préciser.",
      governorate: "Sousse",
      city: "Sousse",
      zone: "Sousse et Sahel",
      price: 2200,
      currency: "TND",
      pricingUnit: "forfait",
      availabilityNote: "",
      image: "images/illustration-musique-dj-2.svg",
      rating: 4.3,
      reviewCount: 3,
      reviews: [
        {
          author: "Hatem",
          city: "Sousse",
          date: "2026-04-11",
          rating: 5,
          text: "Sonorisation claire et matériel impeccable. La piste n’a pas désempli."
        },
        {
          author: "Sirine",
          city: "Nabeul",
          date: "2026-05-03",
          rating: 4,
          text: "Groupe très professionnel, avec de beaux moments en live."
        },
        {
          author: "Aymen",
          city: "Sfax",
          date: "2026-01-18",
          rating: 4,
          text: "Bonne animation, un peu forte au début puis parfaitement dosée."
        }
      ],
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:07:00.000Z",
      updatedAt: "2026-01-07T09:07:00.000Z"
    },
    {
      id: "svc-demo-musique-3",
      providerId: "prov-demo-musique",
      category: "musique-dj",
      title: "Quatuor pour cérémonie",
      description: "Exemple de quatuor fictif pour l’entrée, la cérémonie et le cocktail. Les instruments et la durée de prestation sont à confirmer.",
      governorate: "Sousse",
      city: "Sousse",
      zone: "Sousse et Sahel",
      price: 700,
      currency: "TND",
      pricingUnit: "forfait",
      availabilityNote: "",
      image: "images/illustration-musique-dj-3.svg",
      rating: 4.3,
      reviewCount: 3,
      reviews: [
        {
          author: "Sirine",
          city: "Nabeul",
          date: "2026-05-03",
          rating: 4,
          text: "Groupe très professionnel, avec de beaux moments en live."
        },
        {
          author: "Aymen",
          city: "Sfax",
          date: "2026-01-18",
          rating: 4,
          text: "Bonne animation, un peu forte au début puis parfaitement dosée."
        },
        {
          author: "Nour",
          city: "Kairouan",
          date: "2026-02-07",
          rating: 5,
          text: "Le quatuor a donné beaucoup d’émotion à la cérémonie."
        }
      ],
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:08:00.000Z",
      updatedAt: "2026-01-07T09:08:00.000Z"
    },
    {
      id: "svc-demo-photo",
      providerId: "prov-demo-photo",
      category: "photographes",
      title: "Reportage photo journée complète",
      description: "Exemple de reportage fictif couvrant la préparation, la cérémonie et la réception. Le nombre de photos livrées et les délais restent à définir.",
      governorate: "Sfax",
      city: "Sfax",
      zone: "Sfax et centre de la Tunisie",
      price: 1800,
      currency: "TND",
      pricingUnit: "forfait",
      availabilityNote: "Disponibilité indicative : mai 2027.",
      image: "images/illustration-photographes.svg",
      rating: 4.7,
      reviewCount: 3,
      reviews: [
        {
          author: "Zied",
          city: "Tunis",
          date: "2026-04-11",
          rating: 5,
          text: "Photos lumineuses et naturelles. Nous avons eu un bel album en quelques semaines."
        },
        {
          author: "Amira",
          city: "Sfax",
          date: "2026-05-03",
          rating: 5,
          text: "Très à l’écoute, discret pendant la cérémonie et plein de bonnes idées."
        },
        {
          author: "Yassine",
          city: "Sousse",
          date: "2026-01-18",
          rating: 4,
          text: "Bon reportage sur la journée, avec de beaux portraits de famille."
        }
      ],
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:09:00.000Z",
      updatedAt: "2026-01-07T09:09:00.000Z"
    },
    {
      id: "svc-demo-photo-2",
      providerId: "prov-demo-photo",
      category: "photographes",
      title: "Séance couple et portrait",
      description: "Exemple de séance fictive en studio ou en extérieur, avec une sélection de portraits retouchés. La durée et le nombre de tirages sont à convenir.",
      governorate: "Sfax",
      city: "Sfax",
      zone: "Sfax et centre de la Tunisie",
      price: 900,
      currency: "TND",
      pricingUnit: "forfait",
      availabilityNote: "",
      image: "images/illustration-photographes-2.svg",
      rating: 4.7,
      reviewCount: 3,
      reviews: [
        {
          author: "Amira",
          city: "Sfax",
          date: "2026-05-03",
          rating: 5,
          text: "Très à l’écoute, discret pendant la cérémonie et plein de bonnes idées."
        },
        {
          author: "Yassine",
          city: "Sousse",
          date: "2026-01-18",
          rating: 4,
          text: "Bon reportage sur la journée, avec de beaux portraits de famille."
        },
        {
          author: "Salma",
          city: "Monastir",
          date: "2026-02-07",
          rating: 5,
          text: "Livraison dans les délais annoncés et retouches soignées."
        }
      ],
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:10:00.000Z",
      updatedAt: "2026-01-07T09:10:00.000Z"
    },
    {
      id: "svc-demo-photo-3",
      providerId: "prov-demo-photo",
      category: "photographes",
      title: "Album premium et tirages",
      description: "Exemple de formule fictive avec album relié, tirages et fichiers numériques. Le format de l’album et la quantité de tirages restent à préciser.",
      governorate: "Sfax",
      city: "Sfax",
      zone: "Sfax et centre de la Tunisie",
      price: 3200,
      currency: "TND",
      pricingUnit: "forfait",
      availabilityNote: "",
      image: "images/illustration-photographes-3.svg",
      rating: 4.3,
      reviewCount: 3,
      reviews: [
        {
          author: "Yassine",
          city: "Sousse",
          date: "2026-01-18",
          rating: 4,
          text: "Bon reportage sur la journée, avec de beaux portraits de famille."
        },
        {
          author: "Salma",
          city: "Monastir",
          date: "2026-02-07",
          rating: 5,
          text: "Livraison dans les délais annoncés et retouches soignées."
        },
        {
          author: "Mehdi",
          city: "Hammamet",
          date: "2026-03-22",
          rating: 4,
          text: "La séance couple était un vrai moment de détente."
        }
      ],
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:11:00.000Z",
      updatedAt: "2026-01-07T09:11:00.000Z"
    },
    {
      id: "svc-demo-deco",
      providerId: "prov-demo-deco",
      category: "decoration",
      title: "Arche florale et décoration de cérémonie",
      description: "Exemple de décor fictif pour une cérémonie : arche florale, composition et mise en place. Les fleurs, les dimensions et l’installation restent à préciser.",
      governorate: "Nabeul",
      city: "Nabeul",
      zone: "Cap Bon et Grand Tunis",
      price: 1400,
      currency: "TND",
      pricingUnit: "forfait",
      availabilityNote: "",
      image: "images/illustration-decoration.svg",
      rating: 4.7,
      reviewCount: 3,
      reviews: [
        {
          author: "Rania",
          city: "Nabeul",
          date: "2026-05-03",
          rating: 5,
          text: "L’arche florale était encore plus belle que sur les photos du devis."
        },
        {
          author: "Karim",
          city: "Tunis",
          date: "2026-01-18",
          rating: 5,
          text: "Décor de table raffiné et couleurs exactement comme demandé."
        },
        {
          author: "Ines",
          city: "Ariana",
          date: "2026-02-07",
          rating: 4,
          text: "Belle mise en lumière de la salle. Un peu de retard à l’installation."
        }
      ],
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:12:00.000Z",
      updatedAt: "2026-01-07T09:12:00.000Z"
    },
    {
      id: "svc-demo-deco-2",
      providerId: "prov-demo-deco",
      category: "decoration",
      title: "Décor de table et centres de table",
      description: "Exemple de mise en table fictive pour dix tables, avec centres de table et marque-places. Le nombre de tables et les couleurs sont à convenir.",
      governorate: "Nabeul",
      city: "Nabeul",
      zone: "Cap Bon et Grand Tunis",
      price: 900,
      currency: "TND",
      pricingUnit: "forfait",
      availabilityNote: "Disponibilité indicative : juin 2027.",
      image: "images/illustration-decoration-2.svg",
      rating: 4.7,
      reviewCount: 3,
      reviews: [
        {
          author: "Karim",
          city: "Tunis",
          date: "2026-01-18",
          rating: 5,
          text: "Décor de table raffiné et couleurs exactement comme demandé."
        },
        {
          author: "Ines",
          city: "Ariana",
          date: "2026-02-07",
          rating: 4,
          text: "Belle mise en lumière de la salle. Un peu de retard à l’installation."
        },
        {
          author: "Nizar",
          city: "Sousse",
          date: "2026-03-22",
          rating: 5,
          text: "Installation et démontage sans souci, équipe très soigneuse."
        }
      ],
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:13:00.000Z",
      updatedAt: "2026-01-07T09:13:00.000Z"
    },
    {
      id: "svc-demo-deco-3",
      providerId: "prov-demo-deco",
      category: "decoration",
      title: "Mise en lumière de la salle",
      description: "Exemple de prestation fictive d’éclairage : guirlandes, projecteurs et halos dorés. Le matériel et le temps d’installation restent à confirmer.",
      governorate: "Nabeul",
      city: "Nabeul",
      zone: "Cap Bon et Grand Tunis",
      price: 1800,
      currency: "TND",
      pricingUnit: "forfait",
      availabilityNote: "",
      image: "images/illustration-decoration-3.svg",
      rating: 4.3,
      reviewCount: 3,
      reviews: [
        {
          author: "Ines",
          city: "Ariana",
          date: "2026-02-07",
          rating: 4,
          text: "Belle mise en lumière de la salle. Un peu de retard à l’installation."
        },
        {
          author: "Nizar",
          city: "Sousse",
          date: "2026-03-22",
          rating: 5,
          text: "Installation et démontage sans souci, équipe très soigneuse."
        },
        {
          author: "Farah",
          city: "Sfax",
          date: "2026-04-11",
          rating: 4,
          text: "Les compositions étaient généreuses et ont tenu toute la soirée."
        }
      ],
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:14:00.000Z",
      updatedAt: "2026-01-07T09:14:00.000Z"
    },
    {
      id: "svc-demo-beaute",
      providerId: "prov-demo-beaute",
      category: "maquillage-beaute",
      title: "Maquillage mariée et essai",
      description: "Exemple de prestation beauté fictive : essai de maquillage et mise en beauté le jour du mariage. Les produits et le nombre d’essais ne sont pas renseignés.",
      governorate: "Monastir",
      city: "Monastir",
      zone: "Monastir et Sahel",
      price: 480,
      currency: "TND",
      pricingUnit: "forfait",
      availabilityNote: "Disponibilité indicative : juin 2027.",
      image: "images/illustration-maquillage-beaute.svg",
      rating: 4.7,
      reviewCount: 3,
      reviews: [
        {
          author: "Mariem",
          city: "Tunis",
          date: "2026-01-18",
          rating: 5,
          text: "Maquillage tenu toute la nuit, avec un rendu très naturel."
        },
        {
          author: "Hatem",
          city: "Monastir",
          date: "2026-02-07",
          rating: 5,
          text: "Essai très utile pour ajuster les couleurs. Résultat impeccable."
        },
        {
          author: "Sirine",
          city: "Sousse",
          date: "2026-03-22",
          rating: 4,
          text: "Soins agréables et conseils personnalisés avant le mariage."
        }
      ],
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:15:00.000Z",
      updatedAt: "2026-01-07T09:15:00.000Z"
    },
    {
      id: "svc-demo-beaute-2",
      providerId: "prov-demo-beaute",
      category: "maquillage-beaute",
      title: "Soins visage avant mariage",
      description: "Exemple de soin fictif du visage en institut, quelques semaines avant la cérémonie. Le protocole et le nombre de séances restent à définir.",
      governorate: "Monastir",
      city: "Monastir",
      zone: "Monastir et Sahel",
      price: 180,
      currency: "TND",
      pricingUnit: "forfait",
      availabilityNote: "",
      image: "images/illustration-maquillage-beaute-2.svg",
      rating: 4.3,
      reviewCount: 3,
      reviews: [
        {
          author: "Hatem",
          city: "Monastir",
          date: "2026-02-07",
          rating: 5,
          text: "Essai très utile pour ajuster les couleurs. Résultat impeccable."
        },
        {
          author: "Sirine",
          city: "Sousse",
          date: "2026-03-22",
          rating: 4,
          text: "Soins agréables et conseils personnalisés avant le mariage."
        },
        {
          author: "Aymen",
          city: "Nabeul",
          date: "2026-04-11",
          rating: 4,
          text: "Mise en beauté des invitées bien organisée, malgré le nombre."
        }
      ],
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:16:00.000Z",
      updatedAt: "2026-01-07T09:16:00.000Z"
    },
    {
      id: "svc-demo-beaute-3",
      providerId: "prov-demo-beaute",
      category: "maquillage-beaute",
      title: "Mise en beauté des invitées",
      description: "Exemple de formule fictive pour les proches : maquillage et coiffure rapide sur place. Le nombre de personnes et la durée sont à convenir.",
      governorate: "Monastir",
      city: "Monastir",
      zone: "Monastir et Sahel",
      price: 750,
      currency: "TND",
      pricingUnit: "forfait",
      availabilityNote: "",
      image: "images/illustration-maquillage-beaute-3.svg",
      rating: 4.3,
      reviewCount: 3,
      reviews: [
        {
          author: "Sirine",
          city: "Sousse",
          date: "2026-03-22",
          rating: 4,
          text: "Soins agréables et conseils personnalisés avant le mariage."
        },
        {
          author: "Aymen",
          city: "Nabeul",
          date: "2026-04-11",
          rating: 4,
          text: "Mise en beauté des invitées bien organisée, malgré le nombre."
        },
        {
          author: "Nour",
          city: "Sfax",
          date: "2026-05-03",
          rating: 5,
          text: "Équipe douce et rassurante, parfaite pour le jour J."
        }
      ],
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:17:00.000Z",
      updatedAt: "2026-01-07T09:17:00.000Z"
    },
    {
      id: "svc-demo-video",
      providerId: "prov-demo-video",
      category: "videastes",
      title: "Film de mariage et teaser",
      description: "Exemple de captation vidéo fictive : film de la journée et teaser court pour les réseaux. Les formats et les supports de livraison restent à préciser.",
      governorate: "Sfax",
      city: "Sfax",
      zone: "Sfax et centre de la Tunisie",
      price: 2200,
      currency: "TND",
      pricingUnit: "forfait",
      availabilityNote: "",
      image: "images/illustration-videastes.svg",
      rating: 4.7,
      reviewCount: 3,
      reviews: [
        {
          author: "Zied",
          city: "Tunis",
          date: "2026-02-07",
          rating: 5,
          text: "Film émouvant, monté avec beaucoup de goût. Le teaser est superbe."
        },
        {
          author: "Amira",
          city: "Sousse",
          date: "2026-03-22",
          rating: 5,
          text: "Captation discrète et images très stables. Livraison respectée."
        },
        {
          author: "Yassine",
          city: "Sfax",
          date: "2026-04-11",
          rating: 4,
          text: "Bon équilibre entre les moments officiels et les images spontanées."
        }
      ],
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:18:00.000Z",
      updatedAt: "2026-01-07T09:18:00.000Z"
    },
    {
      id: "svc-demo-video-2",
      providerId: "prov-demo-video",
      category: "videastes",
      title: "Captation multicaméra",
      description: "Exemple de tournage fictif à deux caméras pour la cérémonie et la soirée. Le montage final et la durée du film sont à convenir.",
      governorate: "Sfax",
      city: "Sfax",
      zone: "Sfax et centre de la Tunisie",
      price: 3800,
      currency: "TND",
      pricingUnit: "forfait",
      availabilityNote: "Disponibilité indicative : septembre 2027.",
      image: "images/illustration-videastes-2.svg",
      rating: 4.7,
      reviewCount: 3,
      reviews: [
        {
          author: "Amira",
          city: "Sousse",
          date: "2026-03-22",
          rating: 5,
          text: "Captation discrète et images très stables. Livraison respectée."
        },
        {
          author: "Yassine",
          city: "Sfax",
          date: "2026-04-11",
          rating: 4,
          text: "Bon équilibre entre les moments officiels et les images spontanées."
        },
        {
          author: "Salma",
          city: "Monastir",
          date: "2026-05-03",
          rating: 5,
          text: "Le format court pour les réseaux a beaucoup plu à la famille."
        }
      ],
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:19:00.000Z",
      updatedAt: "2026-01-07T09:19:00.000Z"
    },
    {
      id: "svc-demo-video-3",
      providerId: "prov-demo-video",
      category: "videastes",
      title: "Clip souvenirs pour les réseaux",
      description: "Exemple de montage fictif court, vertical, pensé pour être partagé avec les proches. La musique et les extraits restent à valider.",
      governorate: "Sfax",
      city: "Sfax",
      zone: "Sfax et centre de la Tunisie",
      price: 800,
      currency: "TND",
      pricingUnit: "forfait",
      availabilityNote: "",
      image: "images/illustration-videastes-3.svg",
      rating: 4.3,
      reviewCount: 3,
      reviews: [
        {
          author: "Yassine",
          city: "Sfax",
          date: "2026-04-11",
          rating: 4,
          text: "Bon équilibre entre les moments officiels et les images spontanées."
        },
        {
          author: "Salma",
          city: "Monastir",
          date: "2026-05-03",
          rating: 5,
          text: "Le format court pour les réseaux a beaucoup plu à la famille."
        },
        {
          author: "Mehdi",
          city: "Nabeul",
          date: "2026-01-18",
          rating: 4,
          text: "Un peu de retard sur la première version, vite corrigé."
        }
      ],
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:20:00.000Z",
      updatedAt: "2026-01-07T09:20:00.000Z"
    },
    {
      id: "svc-demo-voitures",
      providerId: "prov-demo-voitures",
      category: "voitures-de-mariage",
      title: "Voiture décorée pour le cortège",
      description: "Exemple de location fictive d’une voiture décorée pour les déplacements du mariage. Le modèle, la durée et les trajets restent à convenir.",
      governorate: "Ben Arous",
      city: "Ben Arous",
      zone: "Grand Tunis",
      price: 600,
      currency: "TND",
      pricingUnit: "forfait",
      availabilityNote: "",
      image: "images/illustration-voitures-de-mariage.svg",
      rating: 4.7,
      reviewCount: 3,
      reviews: [
        {
          author: "Rania",
          city: "Tunis",
          date: "2026-03-22",
          rating: 5,
          text: "Voiture impeccable et décoration élégante pour le cortège."
        },
        {
          author: "Karim",
          city: "Ariana",
          date: "2026-04-11",
          rating: 5,
          text: "Chauffeur ponctuel et très discret, trajets bien préparés."
        },
        {
          author: "Ines",
          city: "Ben Arous",
          date: "2026-05-03",
          rating: 4,
          text: "Cortège bien organisé, avec une belle harmonie de couleurs."
        }
      ],
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:21:00.000Z",
      updatedAt: "2026-01-07T09:21:00.000Z"
    },
    {
      id: "svc-demo-voitures-2",
      providerId: "prov-demo-voitures",
      category: "voitures-de-mariage",
      title: "Berline prestige avec chauffeur",
      description: "Exemple de prestation fictive avec chauffeur pour la mairie et la salle. Le modèle exact et les horaires sont à confirmer.",
      governorate: "Ben Arous",
      city: "Ben Arous",
      zone: "Grand Tunis",
      price: 1200,
      currency: "TND",
      pricingUnit: "forfait",
      availabilityNote: "Disponibilité indicative : juillet 2027.",
      image: "images/illustration-voitures-de-mariage-2.svg",
      rating: 4.3,
      reviewCount: 3,
      reviews: [
        {
          author: "Karim",
          city: "Ariana",
          date: "2026-04-11",
          rating: 5,
          text: "Chauffeur ponctuel et très discret, trajets bien préparés."
        },
        {
          author: "Ines",
          city: "Ben Arous",
          date: "2026-05-03",
          rating: 4,
          text: "Cortège bien organisé, avec une belle harmonie de couleurs."
        },
        {
          author: "Nizar",
          city: "Sousse",
          date: "2026-01-18",
          rating: 4,
          text: "Prestige au rendez-vous, un peu cher pour la durée proposée."
        }
      ],
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:22:00.000Z",
      updatedAt: "2026-01-07T09:22:00.000Z"
    },
    {
      id: "svc-demo-voitures-3",
      providerId: "prov-demo-voitures",
      category: "voitures-de-mariage",
      title: "Cortège de trois véhicules",
      description: "Exemple de cortège fictif de trois voitures assorties pour la famille. Les trajets et le temps d’attente restent à définir.",
      governorate: "Ben Arous",
      city: "Ben Arous",
      zone: "Grand Tunis",
      price: 350,
      currency: "TND",
      pricingUnit: "forfait",
      availabilityNote: "",
      image: "images/illustration-voitures-de-mariage-3.svg",
      rating: 4.3,
      reviewCount: 3,
      reviews: [
        {
          author: "Ines",
          city: "Ben Arous",
          date: "2026-05-03",
          rating: 4,
          text: "Cortège bien organisé, avec une belle harmonie de couleurs."
        },
        {
          author: "Nizar",
          city: "Sousse",
          date: "2026-01-18",
          rating: 4,
          text: "Prestige au rendez-vous, un peu cher pour la durée proposée."
        },
        {
          author: "Farah",
          city: "Sfax",
          date: "2026-02-07",
          rating: 5,
          text: "Très réactif pour ajuster l’heure de départ le jour même."
        }
      ],
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:23:00.000Z",
      updatedAt: "2026-01-07T09:23:00.000Z"
    },
    {
      id: "svc-demo-patisserie",
      providerId: "prov-demo-patisserie",
      category: "patisseries-gateaux",
      title: "Pièce montée et buffet de douceurs",
      description: "Exemple de prestation pâtissière fictive : pièce montée et assortiment de douceurs pour la réception. Les saveurs et le nombre de parts ne sont pas renseignés.",
      governorate: "Nabeul",
      city: "Nabeul",
      zone: "Cap Bon et Grand Tunis",
      price: 900,
      currency: "TND",
      pricingUnit: "forfait",
      availabilityNote: "",
      image: "images/illustration-patisseries-gateaux.svg",
      rating: 4.7,
      reviewCount: 3,
      reviews: [
        {
          author: "Mariem",
          city: "Nabeul",
          date: "2026-04-11",
          rating: 5,
          text: "Pièce montée magnifique et douceurs délicieuses."
        },
        {
          author: "Hatem",
          city: "Tunis",
          date: "2026-05-03",
          rating: 5,
          text: "Gâteau à étages exactement comme sur le croquis, très bon goût."
        },
        {
          author: "Sirine",
          city: "Sousse",
          date: "2026-01-18",
          rating: 4,
          text: "Plateaux généreux, avec un bel assortiment de pâtisseries tunisiennes."
        }
      ],
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:24:00.000Z",
      updatedAt: "2026-01-07T09:24:00.000Z"
    },
    {
      id: "svc-demo-patisserie-2",
      providerId: "prov-demo-patisserie",
      category: "patisseries-gateaux",
      title: "Gâteau à étages personnalisé",
      description: "Exemple de gâteau fictif à trois étages, avec décor floral et parfum au choix. Le nombre de parts et les finitions restent à préciser.",
      governorate: "Nabeul",
      city: "Nabeul",
      zone: "Cap Bon et Grand Tunis",
      price: 450,
      currency: "TND",
      pricingUnit: "forfait",
      availabilityNote: "Disponibilité indicative : mai 2027.",
      image: "images/illustration-patisseries-gateaux-2.svg",
      rating: 4.7,
      reviewCount: 3,
      reviews: [
        {
          author: "Hatem",
          city: "Tunis",
          date: "2026-05-03",
          rating: 5,
          text: "Gâteau à étages exactement comme sur le croquis, très bon goût."
        },
        {
          author: "Sirine",
          city: "Sousse",
          date: "2026-01-18",
          rating: 4,
          text: "Plateaux généreux, avec un bel assortiment de pâtisseries tunisiennes."
        },
        {
          author: "Aymen",
          city: "Monastir",
          date: "2026-02-07",
          rating: 5,
          text: "Livraison ponctuelle et présentation très soignée."
        }
      ],
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:25:00.000Z",
      updatedAt: "2026-01-07T09:25:00.000Z"
    },
    {
      id: "svc-demo-patisserie-3",
      providerId: "prov-demo-patisserie",
      category: "patisseries-gateaux",
      title: "Plateaux de pâtisseries tunisiennes",
      description: "Exemple de plateaux fictifs de pâtisseries traditionnelles pour le café de la réception. La quantité par plateau est à convenir.",
      governorate: "Nabeul",
      city: "Nabeul",
      zone: "Cap Bon et Grand Tunis",
      price: 12,
      currency: "TND",
      pricingUnit: "personne",
      availabilityNote: "",
      image: "images/illustration-patisseries-gateaux-3.svg",
      rating: 4.3,
      reviewCount: 3,
      reviews: [
        {
          author: "Sirine",
          city: "Sousse",
          date: "2026-01-18",
          rating: 4,
          text: "Plateaux généreux, avec un bel assortiment de pâtisseries tunisiennes."
        },
        {
          author: "Aymen",
          city: "Monastir",
          date: "2026-02-07",
          rating: 5,
          text: "Livraison ponctuelle et présentation très soignée."
        },
        {
          author: "Nour",
          city: "Sfax",
          date: "2026-03-22",
          rating: 4,
          text: "Bonne qualité, un peu sucré pour certains invités."
        }
      ],
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:26:00.000Z",
      updatedAt: "2026-01-07T09:26:00.000Z"
    },
    {
      id: "svc-demo-robes",
      providerId: "prov-demo-robes",
      category: "robes-de-mariee",
      title: "Robe de mariée et retouches",
      description: "Exemple de prestation fictive en boutique : choix d’une robe de mariée et retouches. Les collections, tailles et conditions de location ne sont pas renseignées.",
      governorate: "Sfax",
      city: "Sfax",
      zone: "Sfax et centre de la Tunisie",
      price: 2500,
      currency: "TND",
      pricingUnit: "forfait",
      availabilityNote: "Essayages sur rendez-vous — disponibilité à confirmer.",
      image: "images/illustration-robes-de-mariee.svg",
      rating: 4.7,
      reviewCount: 3,
      reviews: [
        {
          author: "Amira",
          city: "Tunis",
          date: "2026-05-03",
          rating: 5,
          text: "Robe superbe et retouches rapides. Je me suis sentie très bien."
        },
        {
          author: "Salma",
          city: "Sfax",
          date: "2026-01-18",
          rating: 5,
          text: "Grand choix d’essayages et conseils honnêtes."
        },
        {
          author: "Mariem",
          city: "Sousse",
          date: "2026-02-07",
          rating: 4,
          text: "Location simple et accessoires bien entretenus."
        }
      ],
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:27:00.000Z",
      updatedAt: "2026-01-07T09:27:00.000Z"
    },
    {
      id: "svc-demo-robes-2",
      providerId: "prov-demo-robes",
      category: "robes-de-mariee",
      title: "Robe de soirée pour la henné",
      description: "Exemple de robe fictive pour la soirée de henné, avec accessoires assortis. Les tailles disponibles et la durée de location restent à préciser.",
      governorate: "Sfax",
      city: "Sfax",
      zone: "Sfax et centre de la Tunisie",
      price: 900,
      currency: "TND",
      pricingUnit: "forfait",
      availabilityNote: "",
      image: "images/illustration-robes-de-mariee-2.svg",
      rating: 4.3,
      reviewCount: 3,
      reviews: [
        {
          author: "Salma",
          city: "Sfax",
          date: "2026-01-18",
          rating: 5,
          text: "Grand choix d’essayages et conseils honnêtes."
        },
        {
          author: "Mariem",
          city: "Sousse",
          date: "2026-02-07",
          rating: 4,
          text: "Location simple et accessoires bien entretenus."
        },
        {
          author: "Sirine",
          city: "Monastir",
          date: "2026-03-22",
          rating: 4,
          text: "La robe de henné était très confortable pour danser."
        }
      ],
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:28:00.000Z",
      updatedAt: "2026-01-07T09:28:00.000Z"
    },
    {
      id: "svc-demo-robes-3",
      providerId: "prov-demo-robes",
      category: "robes-de-mariee",
      title: "Location de robe et accessoires",
      description: "Exemple de formule fictive de location courte durée, avec voile et bijoux. Le nettoyage et la caution sont à convenir.",
      governorate: "Sfax",
      city: "Sfax",
      zone: "Sfax et centre de la Tunisie",
      price: 1200,
      currency: "TND",
      pricingUnit: "forfait",
      availabilityNote: "",
      image: "images/illustration-robes-de-mariee-3.svg",
      rating: 4.3,
      reviewCount: 3,
      reviews: [
        {
          author: "Mariem",
          city: "Sousse",
          date: "2026-02-07",
          rating: 4,
          text: "Location simple et accessoires bien entretenus."
        },
        {
          author: "Sirine",
          city: "Monastir",
          date: "2026-03-22",
          rating: 4,
          text: "La robe de henné était très confortable pour danser."
        },
        {
          author: "Nour",
          city: "Nabeul",
          date: "2026-04-11",
          rating: 5,
          text: "Ajustements réalisés en deux rendez-vous, sans stress."
        }
      ],
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:29:00.000Z",
      updatedAt: "2026-01-07T09:29:00.000Z"
    },
    {
      id: "svc-demo-coiffure",
      providerId: "prov-demo-coiffure",
      category: "coiffeurs",
      title: "Chignon mariée et finitions",
      description: "Exemple de prestation de coiffure fictive : chignon, finitions et tenue de la coiffure. L’essai et le déplacement restent à préciser.",
      governorate: "Tunis",
      city: "Tunis",
      zone: "Grand Tunis",
      price: 350,
      currency: "TND",
      pricingUnit: "forfait",
      availabilityNote: "Disponibilité indicative : juillet 2027.",
      image: "images/illustration-coiffeurs.svg",
      rating: 4.7,
      reviewCount: 3,
      reviews: [
        {
          author: "Rania",
          city: "Tunis",
          date: "2026-01-18",
          rating: 5,
          text: "Chignon impeccable qui a tenu toute la nuit."
        },
        {
          author: "Ines",
          city: "Ariana",
          date: "2026-02-07",
          rating: 5,
          text: "Coiffure de cérémonie très élégante, avec de belles finitions."
        },
        {
          author: "Farah",
          city: "Sousse",
          date: "2026-03-22",
          rating: 4,
          text: "Déplacement à domicile bien organisé, ponctuel et agréable."
        }
      ],
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:30:00.000Z",
      updatedAt: "2026-01-07T09:30:00.000Z"
    },
    {
      id: "svc-demo-coiffure-2",
      providerId: "prov-demo-coiffure",
      category: "coiffeurs",
      title: "Coiffure de cérémonie",
      description: "Exemple de coiffure fictive pour la cérémonie, avec accessoires et fixation durable. Le style et le temps de préparation sont à convenir.",
      governorate: "Tunis",
      city: "Tunis",
      zone: "Grand Tunis",
      price: 250,
      currency: "TND",
      pricingUnit: "forfait",
      availabilityNote: "",
      image: "images/illustration-coiffeurs-2.svg",
      rating: 4.7,
      reviewCount: 3,
      reviews: [
        {
          author: "Ines",
          city: "Ariana",
          date: "2026-02-07",
          rating: 5,
          text: "Coiffure de cérémonie très élégante, avec de belles finitions."
        },
        {
          author: "Farah",
          city: "Sousse",
          date: "2026-03-22",
          rating: 4,
          text: "Déplacement à domicile bien organisé, ponctuel et agréable."
        },
        {
          author: "Sirine",
          city: "Sfax",
          date: "2026-04-11",
          rating: 5,
          text: "Bon conseil sur la tenue des cheveux selon la robe."
        }
      ],
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:31:00.000Z",
      updatedAt: "2026-01-07T09:31:00.000Z"
    },
    {
      id: "svc-demo-coiffure-3",
      providerId: "prov-demo-coiffure",
      category: "coiffeurs",
      title: "Coiffure et maquillage à domicile",
      description: "Exemple de prestation fictive à domicile pour la mariée et deux proches. Le déplacement et le matériel restent à confirmer.",
      governorate: "Tunis",
      city: "Tunis",
      zone: "Grand Tunis",
      price: 600,
      currency: "TND",
      pricingUnit: "forfait",
      availabilityNote: "",
      image: "images/illustration-coiffeurs-3.svg",
      rating: 4.3,
      reviewCount: 3,
      reviews: [
        {
          author: "Farah",
          city: "Sousse",
          date: "2026-03-22",
          rating: 4,
          text: "Déplacement à domicile bien organisé, ponctuel et agréable."
        },
        {
          author: "Sirine",
          city: "Sfax",
          date: "2026-04-11",
          rating: 5,
          text: "Bon conseil sur la tenue des cheveux selon la robe."
        },
        {
          author: "Nour",
          city: "Monastir",
          date: "2026-05-03",
          rating: 4,
          text: "Un peu d’attente entre deux coiffures, mais résultat réussi."
        }
      ],
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:32:00.000Z",
      updatedAt: "2026-01-07T09:32:00.000Z"
    },
    {
      id: "svc-demo-autres",
      providerId: "prov-demo-autres",
      category: "autres-services",
      title: "Faire-part et papeterie de mariage",
      description: "Exemple de prestation fictive : conception de faire-part et de papeterie pour le mariage. Les quantités, modèles et délais restent à définir.",
      governorate: "Médenine",
      city: "Médenine",
      zone: "Sud tunisien",
      price: 600,
      currency: "TND",
      pricingUnit: "forfait",
      availabilityNote: "",
      image: "images/illustration-autres-services.svg",
      rating: 4.7,
      reviewCount: 3,
      reviews: [
        {
          author: "Amira",
          city: "Tunis",
          date: "2026-02-07",
          rating: 5,
          text: "Faire-part très élégants, avec une belle qualité d’impression."
        },
        {
          author: "Salma",
          city: "Kairouan",
          date: "2026-03-22",
          rating: 5,
          text: "Animation henné chaleureuse, appréciée de toute la famille."
        },
        {
          author: "Yassine",
          city: "Sousse",
          date: "2026-04-11",
          rating: 4,
          text: "Photobooth amusant et livre d’or bien mis en valeur."
        }
      ],
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:33:00.000Z",
      updatedAt: "2026-01-07T09:33:00.000Z"
    },
    {
      id: "svc-demo-autres-2",
      providerId: "prov-demo-autres",
      category: "autres-services",
      title: "Animation henné et négafa",
      description: "Exemple de prestation fictive autour de la soirée de henné : animation, installation et accompagnement. Le contenu exact reste à préciser.",
      governorate: "Médenine",
      city: "Médenine",
      zone: "Sud tunisien",
      price: 1200,
      currency: "TND",
      pricingUnit: "forfait",
      availabilityNote: "Disponibilité indicative : avril 2027.",
      image: "images/illustration-autres-services-2.svg",
      rating: 4.3,
      reviewCount: 3,
      reviews: [
        {
          author: "Salma",
          city: "Kairouan",
          date: "2026-03-22",
          rating: 5,
          text: "Animation henné chaleureuse, appréciée de toute la famille."
        },
        {
          author: "Yassine",
          city: "Sousse",
          date: "2026-04-11",
          rating: 4,
          text: "Photobooth amusant et livre d’or bien mis en valeur."
        },
        {
          author: "Mehdi",
          city: "Sfax",
          date: "2026-05-03",
          rating: 4,
          text: "Livraison des papeteries dans les délais, bon suivi."
        }
      ],
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:34:00.000Z",
      updatedAt: "2026-01-07T09:34:00.000Z"
    },
    {
      id: "svc-demo-autres-3",
      providerId: "prov-demo-autres",
      category: "autres-services",
      title: "Photobooth et livre d’or",
      description: "Exemple de location fictive d’un photobooth avec accessoires et livre d’or personnalisé. La durée et les tirages inclus sont à convenir.",
      governorate: "Médenine",
      city: "Médenine",
      zone: "Sud tunisien",
      price: 950,
      currency: "TND",
      pricingUnit: "forfait",
      availabilityNote: "",
      image: "images/illustration-autres-services-3.svg",
      rating: 4.3,
      reviewCount: 3,
      reviews: [
        {
          author: "Yassine",
          city: "Sousse",
          date: "2026-04-11",
          rating: 4,
          text: "Photobooth amusant et livre d’or bien mis en valeur."
        },
        {
          author: "Mehdi",
          city: "Sfax",
          date: "2026-05-03",
          rating: 4,
          text: "Livraison des papeteries dans les délais, bon suivi."
        },
        {
          author: "Rania",
          city: "Nabeul",
          date: "2026-01-18",
          rating: 5,
          text: "Très bonnes idées de détails pour personnaliser la soirée."
        }
      ],
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:35:00.000Z",
      updatedAt: "2026-01-07T09:35:00.000Z"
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
    DEMO_SEED_VERSION: "2026-11-16-v2"
  };
})();
