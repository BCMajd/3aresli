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
      image: "images/cat-salles-de-mariage.jpg",
      alt: "Illustration d’une salle de réception, arche et lumière dorée"
    },
    {
      slug: "traiteurs",
      name: "Traiteurs",
      short: "Menus, buffets et service pour vos invités.",
      description:
        "Menus, buffets, service à table et options pour les invités. Chaque prestataire précise sa formule et son mode de tarification.",
      image: "images/cat-traiteurs.webp",
      alt: "Illustration d’un service traiteur avec cloche de présentation"
    },
    {
      slug: "musique-dj",
      name: "Musique et DJ",
      short: "Animation, orchestre et ambiance musicale.",
      description:
        "Groupes, DJ, sonorisation et animation de soirée. Le répertoire, le matériel et la durée sont présentés par le professionnel.",
      image: "images/cat-musique-dj.webp",
      alt: "Illustration de notes de musique et d’ondes sonores"
    },
    {
      slug: "photographes",
      name: "Photographes",
      short: "Reportage photo de votre journée.",
      description:
        "Reportages, portraits et souvenirs de la journée. Les formules et les livrables sont indiqués lorsque le prestataire les a renseignés.",
      image: "images/cat-photographes.webp",
      alt: "Illustration d’un appareil photo entouré de motifs décoratifs"
    },
    {
      slug: "decoration",
      name: "Décoration",
      short: "Fleurs, arches et mise en scène des espaces.",
      description:
        "Fleurs, arches, éclairage et mise en scène des espaces. Chaque projet de décoration est présenté selon l’univers du prestataire.",
      image: "images/cat-decoration.jpg",
      alt: "Illustration d’un vase et de fleurs décoratives"
    },
    {
      slug: "maquillage-beaute",
      name: "Maquillage et beauté",
      short: "Soins et mise en beauté des mariés.",
      description:
        "Maquillage, soins et préparation beauté des mariés. Les prestations et les essais sont détaillés par le professionnel.",
      image: "images/cat-maquillage-beaute.jpg",
      alt: "Illustration d’un rouge à lèvres et d’un miroir de maquillage"
    },
    {
      slug: "videastes",
      name: "Vidéastes",
      short: "Film et souvenirs en mouvement.",
      description:
        "Films, teasers et captation des moments forts. Les formats et les durées de livraison sont précisés par le vidéaste.",
      image: "images/cat-videastes.jpg",
      alt: "Illustration d’une caméra vidéo"
    },
    {
      slug: "voitures-de-mariage",
      name: "Voitures de mariage",
      short: "Véhicules pour les déplacements du grand jour.",
      description:
        "Véhicules décorés et transport pour le grand jour. Le modèle, les trajets et les options sont renseignés par le prestataire.",
      image: "images/cat-voitures-de-mariage.webp",
      alt: "Illustration d’une voiture de mariage ornée d’un cœur"
    },
    {
      slug: "patisseries-gateaux",
      name: "Pâtisseries et gâteaux",
      short: "Pièces montées et douceurs pour la réception.",
      description:
        "Pièces montées, gâteaux et douceurs pour la réception. Les saveurs, les portions et les délais sont précisés par le prestataire.",
      image: "images/cat-patisseries-gateaux.jpg",
      alt: "Illustration d’un gâteau de mariage à étages"
    },
    {
      slug: "robes-de-mariee",
      name: "Robes de mariée",
      short: "Robes, essayages et accompagnement.",
      description:
        "Robes de mariée, essayages et accompagnement. Les collections et les services de retouche sont indiqués par le professionnel.",
      image: "images/cat-robes-de-mariee.jpg",
      alt: "Illustration d’une robe de mariée à la silhouette évasée"
    },
    {
      slug: "coiffeurs",
      name: "Coiffeurs",
      short: "Coiffure, chignon et finitions.",
      description:
        "Coiffure, chignon et finitions pour les mariés. Les essais et les prestations le jour J sont présentés par le professionnel.",
      image: "images/cat-coiffeurs.webp",
      alt: "Illustration de ciseaux de coiffure et de motifs dorés"
    },
    {
      slug: "autres-services",
      name: "Autres services",
      short: "Faire-part, cérémonie et services complémentaires.",
      description:
        "Faire-part, cérémonie, animation et services complémentaires. Cette catégorie accueille les prestations qui complètent l’organisation du mariage.",
      image: "images/cat-autres-services.jpg",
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
    { value: "images/cat-salles-de-mariage.jpg", label: "Salle de réception" },
    { value: "images/cat-traiteurs.webp", label: "Traiteur" },
    { value: "images/cat-musique-dj.webp", label: "Musique et DJ" },
    { value: "images/cat-photographes.webp", label: "Photographe" },
    { value: "images/cat-decoration.jpg", label: "Décoration" },
    { value: "images/cat-maquillage-beaute.jpg", label: "Maquillage et beauté" },
    { value: "images/cat-videastes.jpg", label: "Vidéaste" },
    { value: "images/cat-voitures-de-mariage.webp", label: "Voiture de mariage" },
    { value: "images/cat-patisseries-gateaux.jpg", label: "Pâtisserie et gâteau" },
    { value: "images/cat-robes-de-mariee.jpg", label: "Robe de mariée" },
    { value: "images/cat-coiffeurs.webp", label: "Coiffeur" },
    { value: "images/cat-autres-services.jpg", label: "Autres services" }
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
      name: "Dar El Firdaws — Salle de réception",
      note: "Pour gérer un profil, des services et les demandes reçues."
    },
    {
      role: "prestataire",
      label: "Prestataire — décoration",
      email: "demo.celebrations@3aresli.tn",
      name: "Atelier Célébrations — Décoration",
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
      id: "prov-demo-salles-1",
      userId: "usr-demo-salle",
      businessName: "Dar El Firdaws",
      description: "Salle de réception de 200 places au cœur de Tunis, avec patio andalou, espace cérémonie et piste de danse.",
      governorate: "Tunis",
      city: "Tunis",
      zone: "Grand Tunis",
      phone: "",
      coverImage: "images/providers/salles-de-mariage-1-2.webp",
      gallery: ["images/providers/salles-de-mariage-1-2.webp", "images/providers/salles-de-mariage-1-3.webp", "images/providers/salles-de-mariage-1-1.webp"],
      published: true,
      demo: true,
      createdAt: "2026-01-06T09:00:00.000Z",
      updatedAt: "2026-01-06T09:00:00.000Z"
    },
    {
      id: "prov-demo-salles-2",
      userId: "usr-demo-salles-2",
      businessName: "Les Terrasses de Yasmine",
      description: "Terrasse panoramique face à la baie de Hammamet, salon climatisé et hébergement pour les mariés.",
      governorate: "Nabeul",
      city: "Hammamet",
      zone: "Cap Bon",
      phone: "",
      coverImage: "images/providers/salles-de-mariage-2-1.webp",
      gallery: ["images/providers/salles-de-mariage-2-1.webp", "images/providers/salles-de-mariage-2-3.webp", "images/providers/salles-de-mariage-2-2.webp"],
      published: true,
      demo: true,
      createdAt: "2026-01-06T09:00:00.000Z",
      updatedAt: "2026-01-06T09:00:00.000Z"
    },
    {
      id: "prov-demo-salles-3",
      userId: "usr-demo-salles-3",
      businessName: "Domaine El Bahr",
      description: "Domaine clos avec jardin, piscine et grande tente pour recevoir jusqu’à 300 invités.",
      governorate: "Sousse",
      city: "Sousse",
      zone: "Sahel",
      phone: "",
      coverImage: "images/providers/salles-de-mariage-3-1.webp",
      gallery: ["images/providers/salles-de-mariage-3-1.webp", "images/providers/salles-de-mariage-3-2.webp", "images/providers/salles-de-mariage-3-3.webp"],
      published: true,
      demo: true,
      createdAt: "2026-01-06T09:00:00.000Z",
      updatedAt: "2026-01-06T09:00:00.000Z"
    },
    {
      id: "prov-demo-traiteurs-1",
      userId: "usr-demo-traiteur",
      businessName: "Table & Saveurs",
      description: "Traiteur de quartier spécialisé dans les menus tunisiens servis à table, avec options végétariennes.",
      governorate: "Ariana",
      city: "Ariana",
      zone: "Grand Tunis",
      phone: "",
      coverImage: "images/providers/traiteurs-1-2.webp",
      gallery: ["images/providers/traiteurs-1-2.webp", "images/providers/traiteurs-1-1.webp"],
      published: true,
      demo: true,
      createdAt: "2026-01-06T09:00:00.000Z",
      updatedAt: "2026-01-06T09:00:00.000Z"
    },
    {
      id: "prov-demo-traiteurs-2",
      userId: "usr-demo-traiteurs-2",
      businessName: "Dar Zitouna Traiteur",
      description: "Cuisine méditerranéenne et buffets pour les réceptions de plus de 150 invités.",
      governorate: "Sfax",
      city: "Sfax",
      zone: "Centre",
      phone: "",
      coverImage: "images/providers/traiteurs-2-3.webp",
      gallery: ["images/providers/traiteurs-2-3.webp", "images/providers/traiteurs-2-2.webp", "images/providers/traiteurs-2-1.webp"],
      published: true,
      demo: true,
      createdAt: "2026-01-06T09:00:00.000Z",
      updatedAt: "2026-01-06T09:00:00.000Z"
    },
    {
      id: "prov-demo-traiteurs-3",
      userId: "usr-demo-traiteurs-3",
      businessName: "Cuisine de Djerba",
      description: "Saveurs du Sud, couscous et grillades pour les mariages de Djerba et du continent.",
      governorate: "Médenine",
      city: "Houmt Souk",
      zone: "Djerba",
      phone: "",
      coverImage: "images/providers/traiteurs-3-1.webp",
      gallery: ["images/providers/traiteurs-3-1.webp", "images/providers/traiteurs-3-2.webp", "images/providers/traiteurs-3-3.webp"],
      published: true,
      demo: true,
      createdAt: "2026-01-06T09:00:00.000Z",
      updatedAt: "2026-01-06T09:00:00.000Z"
    },
    {
      id: "prov-demo-musique-1",
      userId: "usr-demo-musique",
      businessName: "Orchestre Nour",
      description: "Formation de sept musiciens pour les soirées de mariage, du malouf à la variété.",
      governorate: "Sousse",
      city: "Sousse",
      zone: "Sahel",
      phone: "",
      coverImage: "images/providers/musique-dj-1-1.webp",
      gallery: ["images/providers/musique-dj-1-1.webp", "images/providers/musique-dj-1-2.webp", "images/providers/musique-dj-1-3.webp"],
      published: true,
      demo: true,
      createdAt: "2026-01-06T09:00:00.000Z",
      updatedAt: "2026-01-06T09:00:00.000Z"
    },
    {
      id: "prov-demo-musique-2",
      userId: "usr-demo-musique-2",
      businessName: "DJ Carthage",
      description: "DJ et sonorisation pour les réceptions du Grand Tunis, avec éclairage de salle.",
      governorate: "Tunis",
      city: "Tunis",
      zone: "Grand Tunis",
      phone: "",
      coverImage: "images/providers/musique-dj-2-2.webp",
      gallery: ["images/providers/musique-dj-2-2.webp", "images/providers/musique-dj-2-1.webp", "images/providers/musique-dj-2-3.webp"],
      published: true,
      demo: true,
      createdAt: "2026-01-06T09:00:00.000Z",
      updatedAt: "2026-01-06T09:00:00.000Z"
    },
    {
      id: "prov-demo-musique-3",
      userId: "usr-demo-musique-3",
      businessName: "Troupe El Mezoued",
      description: "Troupe traditionnelle de mezoued et percussion pour l’entrée des mariés.",
      governorate: "Nabeul",
      city: "Nabeul",
      zone: "Cap Bon",
      phone: "",
      coverImage: "images/providers/musique-dj-3-2.webp",
      gallery: ["images/providers/musique-dj-3-2.webp", "images/providers/musique-dj-3-1.webp", "images/providers/musique-dj-3-3.webp"],
      published: true,
      demo: true,
      createdAt: "2026-01-06T09:00:00.000Z",
      updatedAt: "2026-01-06T09:00:00.000Z"
    },
    {
      id: "prov-demo-photographes-1",
      userId: "usr-demo-studio",
      businessName: "Studio Lumière",
      description: "Studio photo de mariage à Sfax, spécialisé dans les reportages de cérémonie et de réception.",
      governorate: "Sfax",
      city: "Sfax",
      zone: "Centre",
      phone: "",
      coverImage: "images/providers/photographes-1-1.webp",
      gallery: ["images/providers/photographes-1-1.webp", "images/providers/photographes-1-2.webp", "images/providers/photographes-1-3.webp"],
      published: true,
      demo: true,
      createdAt: "2026-01-06T09:00:00.000Z",
      updatedAt: "2026-01-06T09:00:00.000Z"
    },
    {
      id: "prov-demo-photographes-2",
      userId: "usr-demo-photographes-2",
      businessName: "Regard de Carthage",
      description: "Photographe de mariage à Tunis, entre reportage documentaire et portraits posés.",
      governorate: "Tunis",
      city: "Tunis",
      zone: "Grand Tunis",
      phone: "",
      coverImage: "images/providers/photographes-2-2.webp",
      gallery: ["images/providers/photographes-2-2.webp", "images/providers/photographes-2-1.webp", "images/providers/photographes-2-3.webp"],
      published: true,
      demo: true,
      createdAt: "2026-01-06T09:00:00.000Z",
      updatedAt: "2026-01-06T09:00:00.000Z"
    },
    {
      id: "prov-demo-photographes-3",
      userId: "usr-demo-photographes-3",
      businessName: "Studio Djerba",
      description: "Reportages photo en extérieur sur les plages et dans les villages de Djerba.",
      governorate: "Médenine",
      city: "Houmt Souk",
      zone: "Djerba",
      phone: "",
      coverImage: "images/providers/photographes-3-1.webp",
      gallery: ["images/providers/photographes-3-1.webp", "images/providers/photographes-3-2.webp", "images/providers/photographes-3-3.webp"],
      published: true,
      demo: true,
      createdAt: "2026-01-06T09:00:00.000Z",
      updatedAt: "2026-01-06T09:00:00.000Z"
    },
    {
      id: "prov-demo-decoration-1",
      userId: "usr-demo-celebrations",
      businessName: "Atelier Célébrations",
      description: "Atelier de décoration florale et de scénographie pour les cérémonies et réceptions.",
      governorate: "Nabeul",
      city: "Nabeul",
      zone: "Cap Bon",
      phone: "",
      coverImage: "images/providers/decoration-1-1.webp",
      gallery: ["images/providers/decoration-1-1.webp", "images/providers/decoration-1-2.webp", "images/providers/decoration-1-3.webp"],
      published: true,
      demo: true,
      createdAt: "2026-01-06T09:00:00.000Z",
      updatedAt: "2026-01-06T09:00:00.000Z"
    },
    {
      id: "prov-demo-decoration-2",
      userId: "usr-demo-decoration-2",
      businessName: "Maison El Warda",
      description: "Décoratrice spécialisée dans les salles de réception et les tables d’honneur.",
      governorate: "Tunis",
      city: "Tunis",
      zone: "Grand Tunis",
      phone: "",
      coverImage: "images/providers/decoration-2-2.webp",
      gallery: ["images/providers/decoration-2-2.webp", "images/providers/decoration-2-3.webp", "images/providers/decoration-2-1.webp"],
      published: true,
      demo: true,
      createdAt: "2026-01-06T09:00:00.000Z",
      updatedAt: "2026-01-06T09:00:00.000Z"
    },
    {
      id: "prov-demo-decoration-3",
      userId: "usr-demo-decoration-3",
      businessName: "Studio Sable & Fleurs",
      description: "Décors bohèmes et naturels pour les mariages en plein air sur la côte du Sahel.",
      governorate: "Monastir",
      city: "Monastir",
      zone: "Sahel",
      phone: "",
      coverImage: "images/providers/decoration-3-1.webp",
      gallery: ["images/providers/decoration-3-1.webp", "images/providers/decoration-3-2.webp"],
      published: true,
      demo: true,
      createdAt: "2026-01-06T09:00:00.000Z",
      updatedAt: "2026-01-06T09:00:00.000Z"
    },
    {
      id: "prov-demo-beaute-1",
      userId: "usr-demo-beaute",
      businessName: "Atelier Éclat",
      description: "Maquilleuse professionnelle pour les mariées, avec essai et accompagnement jusqu’au soir.",
      governorate: "Monastir",
      city: "Monastir",
      zone: "Sahel",
      phone: "",
      coverImage: "images/providers/maquillage-beaute-1.jpg",
      gallery: ["images/providers/maquillage-beaute-1.jpg", "images/providers/maquillage-beaute-1-1.webp", "images/providers/maquillage-beaute-1-2.webp"],
      published: true,
      demo: true,
      createdAt: "2026-01-06T09:00:00.000Z",
      updatedAt: "2026-01-06T09:00:00.000Z"
    },
    {
      id: "prov-demo-beaute-2",
      userId: "usr-demo-beaute-2",
      businessName: "Beauté by Ines",
      description: "Studio beauté à Tunis proposant maquillage et coiffure pour les mariés.",
      governorate: "Tunis",
      city: "Tunis",
      zone: "Grand Tunis",
      phone: "",
      coverImage: "images/providers/maquillage-beaute-2-1.webp",
      gallery: ["images/providers/maquillage-beaute-2-1.webp", "images/providers/maquillage-beaute-2-2.webp", "images/providers/maquillage-beaute-2-3.webp"],
      published: true,
      demo: true,
      createdAt: "2026-01-06T09:00:00.000Z",
      updatedAt: "2026-01-06T09:00:00.000Z"
    },
    {
      id: "prov-demo-beaute-3",
      userId: "usr-demo-beaute-3",
      businessName: "Studio Rose",
      description: "Soins du visage et maquillage naturel pour un rendu lumineux sur les photos.",
      governorate: "Sousse",
      city: "Sousse",
      zone: "Sahel",
      phone: "",
      coverImage: "images/providers/maquillage-beaute-3-1.webp",
      gallery: ["images/providers/maquillage-beaute-3-1.webp", "images/providers/maquillage-beaute-3-2.webp", "images/providers/maquillage-beaute-3-3.webp"],
      published: true,
      demo: true,
      createdAt: "2026-01-06T09:00:00.000Z",
      updatedAt: "2026-01-06T09:00:00.000Z"
    },
    {
      id: "prov-demo-videastes-1",
      userId: "usr-demo-video",
      businessName: "Regard Filmé",
      description: "Vidéaste de mariage à Sfax, spécialisé dans les films de cérémonie et les teasers.",
      governorate: "Sfax",
      city: "Sfax",
      zone: "Centre",
      phone: "",
      coverImage: "images/providers/videastes-1.jpg",
      gallery: ["images/providers/videastes-1.jpg", "images/providers/videastes-2.jpg", "images/providers/videastes-3.jpg"],
      published: true,
      demo: true,
      createdAt: "2026-01-06T09:00:00.000Z",
      updatedAt: "2026-01-06T09:00:00.000Z"
    },
    {
      id: "prov-demo-videastes-2",
      userId: "usr-demo-videastes-2",
      businessName: "Ciné Carthage",
      description: "Équipe de deux vidéastes et pilote de drone pour les mariages du Grand Tunis.",
      governorate: "Ariana",
      city: "Ariana",
      zone: "Grand Tunis",
      phone: "",
      coverImage: "images/providers/videastes-2.jpg",
      gallery: ["images/providers/videastes-2.jpg", "images/providers/videastes-3.jpg", "images/providers/videastes-1.jpg"],
      published: true,
      demo: true,
      createdAt: "2026-01-06T09:00:00.000Z",
      updatedAt: "2026-01-06T09:00:00.000Z"
    },
    {
      id: "prov-demo-videastes-3",
      userId: "usr-demo-videastes-3",
      businessName: "Studio Yasmine",
      description: "Films de mariage et contenus courts pour les réseaux sociaux, à Hammamet et au Cap Bon.",
      governorate: "Nabeul",
      city: "Hammamet",
      zone: "Cap Bon",
      phone: "",
      coverImage: "images/providers/videastes-3.jpg",
      gallery: ["images/providers/videastes-3.jpg", "images/providers/videastes-1.jpg", "images/providers/videastes-2.jpg"],
      published: true,
      demo: true,
      createdAt: "2026-01-06T09:00:00.000Z",
      updatedAt: "2026-01-06T09:00:00.000Z"
    },
    {
      id: "prov-demo-voitures-1",
      userId: "usr-demo-voitures",
      businessName: "Prestige Cortège",
      description: "Location de berlines de prestige avec chauffeur pour les mariages du Grand Tunis.",
      governorate: "Ben Arous",
      city: "Ben Arous",
      zone: "Grand Tunis",
      phone: "",
      coverImage: "images/providers/voitures-de-mariage-1-1.webp",
      gallery: ["images/providers/voitures-de-mariage-1-1.webp", "images/providers/voitures-de-mariage-1-2.webp"],
      published: true,
      demo: true,
      createdAt: "2026-01-06T09:00:00.000Z",
      updatedAt: "2026-01-06T09:00:00.000Z"
    },
    {
      id: "prov-demo-voitures-2",
      userId: "usr-demo-voitures-2",
      businessName: "Classic Cars Tunis",
      description: "Voitures de collection et modèles anciens pour un cortège élégant.",
      governorate: "Tunis",
      city: "Tunis",
      zone: "Grand Tunis",
      phone: "",
      coverImage: "images/providers/voitures-de-mariage-2-1.webp",
      gallery: ["images/providers/voitures-de-mariage-2-1.webp", "images/providers/voitures-de-mariage-2-2.webp", "images/providers/voitures-de-mariage-2-3.webp"],
      published: true,
      demo: true,
      createdAt: "2026-01-06T09:00:00.000Z",
      updatedAt: "2026-01-06T09:00:00.000Z"
    },
    {
      id: "prov-demo-voitures-3",
      userId: "usr-demo-voitures-3",
      businessName: "Limousine Sahel",
      description: "Limousine et cortège de véhicules pour les mariages de Sousse et du Sahel.",
      governorate: "Sousse",
      city: "Sousse",
      zone: "Sahel",
      phone: "",
      coverImage: "images/providers/voitures-de-mariage-3-1.webp",
      gallery: ["images/providers/voitures-de-mariage-3-1.webp", "images/providers/voitures-de-mariage-3-2.webp", "images/providers/voitures-de-mariage-3-3.webp"],
      published: true,
      demo: true,
      createdAt: "2026-01-06T09:00:00.000Z",
      updatedAt: "2026-01-06T09:00:00.000Z"
    },
    {
      id: "prov-demo-patisseries-1",
      userId: "usr-demo-patisserie",
      businessName: "Douceurs de Nabeul",
      description: "Pâtisserie artisanale spécialisée dans les pièces montées et les douceurs tunisiennes.",
      governorate: "Nabeul",
      city: "Nabeul",
      zone: "Cap Bon",
      phone: "",
      coverImage: "images/providers/patisseries-gateaux-1-1.webp",
      gallery: ["images/providers/patisseries-gateaux-1-1.webp", "images/providers/patisseries-gateaux-1-2.webp", "images/providers/patisseries-gateaux-1-3.webp"],
      published: true,
      demo: true,
      createdAt: "2026-01-06T09:00:00.000Z",
      updatedAt: "2026-01-06T09:00:00.000Z"
    },
    {
      id: "prov-demo-patisseries-2",
      userId: "usr-demo-patisseries-2",
      businessName: "Pâtisserie El Manar",
      description: "Gâteaux de mariage personnalisés et livraison en salle à Sfax.",
      governorate: "Sfax",
      city: "Sfax",
      zone: "Centre",
      phone: "",
      coverImage: "images/providers/patisseries-gateaux-2-1.webp",
      gallery: ["images/providers/patisseries-gateaux-2-1.webp", "images/providers/patisseries-gateaux-2-2.webp", "images/providers/patisseries-gateaux-2-3.webp"],
      published: true,
      demo: true,
      createdAt: "2026-01-06T09:00:00.000Z",
      updatedAt: "2026-01-06T09:00:00.000Z"
    },
    {
      id: "prov-demo-patisseries-3",
      userId: "usr-demo-patisseries-3",
      businessName: "Maison du Sucre",
      description: "Buffets de douceurs et pièces montées pour les grandes réceptions.",
      governorate: "Tunis",
      city: "Tunis",
      zone: "Grand Tunis",
      phone: "",
      coverImage: "images/providers/patisseries-gateaux-3-1.webp",
      gallery: ["images/providers/patisseries-gateaux-3-1.webp", "images/providers/patisseries-gateaux-3-2.webp", "images/providers/patisseries-gateaux-3-3.webp"],
      published: true,
      demo: true,
      createdAt: "2026-01-06T09:00:00.000Z",
      updatedAt: "2026-01-06T09:00:00.000Z"
    },
    {
      id: "prov-demo-robes-1",
      userId: "usr-demo-robes",
      businessName: "Atelier Sfax",
      description: "Atelier de robes de mariée sur mesure, avec trois essayages inclus.",
      governorate: "Sfax",
      city: "Sfax",
      zone: "Centre",
      phone: "",
      coverImage: "images/providers/robes-de-mariee-1-1.webp",
      gallery: ["images/providers/robes-de-mariee-1-1.webp", "images/providers/robes-de-mariee-1-2.webp", "images/providers/robes-de-mariee-1-3.webp"],
      published: true,
      demo: true,
      createdAt: "2026-01-06T09:00:00.000Z",
      updatedAt: "2026-01-06T09:00:00.000Z"
    },
    {
      id: "prov-demo-robes-2",
      userId: "usr-demo-robes-2",
      businessName: "Maison Blanche Tunis",
      description: "Boutique de robes de mariée en location, collections classiques et modernes.",
      governorate: "Tunis",
      city: "Tunis",
      zone: "Grand Tunis",
      phone: "",
      coverImage: "images/providers/robes-de-mariee-2-1.webp",
      gallery: ["images/providers/robes-de-mariee-2-1.webp", "images/providers/robes-de-mariee-2-2.webp", "images/providers/robes-de-mariee-2-3.webp"],
      published: true,
      demo: true,
      createdAt: "2026-01-06T09:00:00.000Z",
      updatedAt: "2026-01-06T09:00:00.000Z"
    },
    {
      id: "prov-demo-robes-3",
      userId: "usr-demo-robes-3",
      businessName: "Atelier Yasmine",
      description: "Robes sirène et voiles brodés pour les mariées du Sahel.",
      governorate: "Sousse",
      city: "Sousse",
      zone: "Sahel",
      phone: "",
      coverImage: "images/providers/robes-de-mariee-3-1.webp",
      gallery: ["images/providers/robes-de-mariee-3-1.webp", "images/providers/robes-de-mariee-3-2.webp", "images/providers/robes-de-mariee-3-3.webp"],
      published: true,
      demo: true,
      createdAt: "2026-01-06T09:00:00.000Z",
      updatedAt: "2026-01-06T09:00:00.000Z"
    },
    {
      id: "prov-demo-coiffeurs-1",
      userId: "usr-demo-coiffure",
      businessName: "Salon Carthage",
      description: "Salon de coiffure spécialisé dans les chignons de mariée et les coiffures de cérémonie.",
      governorate: "Tunis",
      city: "Tunis",
      zone: "Grand Tunis",
      phone: "",
      coverImage: "images/providers/coiffeurs-1.jpg",
      gallery: ["images/providers/coiffeurs-1.jpg", "images/providers/coiffeurs-2.jpg", "images/providers/coiffeurs-3.jpg"],
      published: true,
      demo: true,
      createdAt: "2026-01-06T09:00:00.000Z",
      updatedAt: "2026-01-06T09:00:00.000Z"
    },
    {
      id: "prov-demo-coiffeurs-2",
      userId: "usr-demo-coiffeurs-2",
      businessName: "Coiffure Élégance",
      description: "Coiffeuse à domicile pour les mariées de Monastir et du Sahel.",
      governorate: "Monastir",
      city: "Monastir",
      zone: "Sahel",
      phone: "",
      coverImage: "images/providers/coiffeurs-2.jpg",
      gallery: ["images/providers/coiffeurs-2.jpg", "images/providers/coiffeurs-3.jpg", "images/providers/coiffeurs-1.jpg"],
      published: true,
      demo: true,
      createdAt: "2026-01-06T09:00:00.000Z",
      updatedAt: "2026-01-06T09:00:00.000Z"
    },
    {
      id: "prov-demo-coiffeurs-3",
      userId: "usr-demo-coiffeurs-3",
      businessName: "Salon Sfax Beauté",
      description: "Soins capillaires et chignons souples pour les mariées de Sfax.",
      governorate: "Sfax",
      city: "Sfax",
      zone: "Centre",
      phone: "",
      coverImage: "images/providers/coiffeurs-3.jpg",
      gallery: ["images/providers/coiffeurs-3.jpg", "images/providers/coiffeurs-1.jpg", "images/providers/coiffeurs-2.jpg"],
      published: true,
      demo: true,
      createdAt: "2026-01-06T09:00:00.000Z",
      updatedAt: "2026-01-06T09:00:00.000Z"
    },
    {
      id: "prov-demo-autres-1",
      userId: "usr-demo-autres",
      businessName: "Papeterie & Détails",
      description: "Atelier de papeterie et de calligraphie pour les mariages de Djerba et du Sud.",
      governorate: "Médenine",
      city: "Médenine",
      zone: "Djerba",
      phone: "",
      coverImage: "images/providers/autres-services-1.jpg",
      gallery: ["images/providers/autres-services-1.jpg", "images/providers/autres-services-2.jpg", "images/providers/autres-services-3.jpg"],
      published: true,
      demo: true,
      createdAt: "2026-01-06T09:00:00.000Z",
      updatedAt: "2026-01-06T09:00:00.000Z"
    },
    {
      id: "prov-demo-autres-2",
      userId: "usr-demo-autres-2",
      businessName: "Cérémonie El Henna",
      description: "Organisation de cérémonies de henné traditionnelles avec décor et animation.",
      governorate: "Tunis",
      city: "Tunis",
      zone: "Grand Tunis",
      phone: "",
      coverImage: "images/providers/autres-services-2.jpg",
      gallery: ["images/providers/autres-services-2.jpg", "images/providers/autres-services-3.jpg", "images/providers/autres-services-1.jpg"],
      published: true,
      demo: true,
      createdAt: "2026-01-06T09:00:00.000Z",
      updatedAt: "2026-01-06T09:00:00.000Z"
    },
    {
      id: "prov-demo-autres-3",
      userId: "usr-demo-autres-3",
      businessName: "Atelier Outia",
      description: "Plateaux d’outia et cadeaux invités préparés à Nabeul.",
      governorate: "Nabeul",
      city: "Nabeul",
      zone: "Cap Bon",
      phone: "",
      coverImage: "images/providers/autres-services-3.jpg",
      gallery: ["images/providers/autres-services-3.jpg", "images/providers/autres-services-1.jpg", "images/providers/autres-services-2.jpg"],
      published: true,
      demo: true,
      createdAt: "2026-01-06T09:00:00.000Z",
      updatedAt: "2026-01-06T09:00:00.000Z"
    }
  ];

  var DEMO_SERVICES = [
    {
      id: "svc-demo-salles-1",
      providerId: "prov-demo-salles-1",
      category: "salles-de-mariage",
      title: "Salle de réception avec patio andalou",
      description: "Location de la salle pour 200 invités : patio, espace cérémonie, piste de danse et loges pour les mariés.",
      governorate: "Tunis",
      city: "Tunis",
      zone: "Grand Tunis",
      price: 3200,
      currency: "TND",
      pricingUnit: "forfait",
      availabilityNote: "Disponibilité indicative pour 2027 : nous consulter.",
      image: "images/providers/salles-de-mariage-1-2.webp",
      rating: 4.7,
      reviewCount: 3,
      reviews: [
        {
          author: "Fares",
          city: "Tunis",
          date: "2026-01-18",
          rating: 5,
          text: "La salle était lumineuse et parfaitement préparée pour la réception. L’équipe a respecté le plan de table et nos horaires."
        },
        {
          author: "Nour",
          city: "Ariana",
          date: "2026-02-07",
          rating: 5,
          text: "Le patio a beaucoup plu aux invités. Les échanges avant le jour J ont été simples et rapides."
        },
        {
          author: "Sami",
          city: "Ben Arous",
          date: "2026-03-22",
          rating: 4,
          text: "La piste de danse était très bien placée. Un peu d’attente à l’installation, mais le résultat était au rendez-vous."
        }
      ],
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:00:00.000Z",
      updatedAt: "2026-01-07T09:00:00.000Z"
    },
    {
      id: "svc-demo-salles-2",
      providerId: "prov-demo-salles-2",
      category: "salles-de-mariage",
      title: "Réception en terrasse face à la mer",
      description: "Privatisation de la terrasse et du salon pour 180 invités, avec vue mer et suite pour les mariés.",
      governorate: "Nabeul",
      city: "Hammamet",
      zone: "Cap Bon",
      price: 4800,
      currency: "TND",
      pricingUnit: "forfait",
      availabilityNote: "Disponibilités de mai à octobre.",
      image: "images/providers/salles-de-mariage-2-1.webp",
      rating: 4.7,
      reviewCount: 3,
      reviews: [
        {
          author: "Hela",
          city: "Hammamet",
          date: "2026-04-11",
          rating: 5,
          text: "Le patio a beaucoup plu aux invités. Les échanges avant le jour J ont été simples et rapides."
        },
        {
          author: "Oussama",
          city: "Sousse",
          date: "2026-05-16",
          rating: 4,
          text: "La piste de danse était très bien placée. Un peu d’attente à l’installation, mais le résultat était au rendez-vous."
        },
        {
          author: "Meriem",
          city: "Monastir",
          date: "2026-06-06",
          rating: 5,
          text: "La salle était lumineuse et parfaitement préparée pour la réception. L’équipe a respecté le plan de table et nos horaires."
        }
      ],
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:00:00.000Z",
      updatedAt: "2026-01-07T09:00:00.000Z"
    },
    {
      id: "svc-demo-salles-3",
      providerId: "prov-demo-salles-3",
      category: "salles-de-mariage",
      title: "Domaine privatif avec jardin et piscine",
      description: "Location du domaine pour une journée : jardin, piscine, tente de réception et parking privé.",
      governorate: "Sousse",
      city: "Sousse",
      zone: "Sahel",
      price: 5500,
      currency: "TND",
      pricingUnit: "forfait",
      availabilityNote: "Visites sur rendez-vous.",
      image: "images/providers/salles-de-mariage-3-1.webp",
      rating: 4.3,
      reviewCount: 3,
      reviews: [
        {
          author: "Achref",
          city: "Sousse",
          date: "2026-07-19",
          rating: 4,
          text: "La piste de danse était très bien placée. Un peu d’attente à l’installation, mais le résultat était au rendez-vous."
        },
        {
          author: "Amira",
          city: "Djerba",
          date: "2026-08-23",
          rating: 5,
          text: "La salle était lumineuse et parfaitement préparée pour la réception. L’équipe a respecté le plan de table et nos horaires."
        },
        {
          author: "Yassine",
          city: "Mahdia",
          date: "2026-09-12",
          rating: 4,
          text: "Le patio a beaucoup plu aux invités. Les échanges avant le jour J ont été simples et rapides."
        }
      ],
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:00:00.000Z",
      updatedAt: "2026-01-07T09:00:00.000Z"
    },
    {
      id: "svc-demo-traiteurs-1",
      providerId: "prov-demo-traiteurs-1",
      category: "traiteurs",
      title: "Menu tunisien servi à table",
      description: "Menu complet en cinq services pour 120 invités, avec service en salle et option végétarienne.",
      governorate: "Ariana",
      city: "Ariana",
      zone: "Grand Tunis",
      price: 38,
      currency: "TND",
      pricingUnit: "personne",
      availabilityNote: "Commande à confirmer 3 semaines avant la date.",
      image: "images/providers/traiteurs-1-2.webp",
      rating: 4.7,
      reviewCount: 3,
      reviews: [
        {
          author: "Hatem",
          city: "Ariana",
          date: "2026-01-18",
          rating: 5,
          text: "Les plats étaient généreux et servis à bonne température. Le service en salle a été discret et efficace."
        },
        {
          author: "Leila",
          city: "Ariana",
          date: "2026-02-07",
          rating: 5,
          text: "Les options végétariennes ont été appréciées. La présentation du buffet était soignée."
        },
        {
          author: "Anis",
          city: "Ben Arous",
          date: "2026-03-22",
          rating: 4,
          text: "Les pâtisseries salées ont eu beaucoup de succès. Le timing entre les services mériterait d’être un peu plus souple."
        }
      ],
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:00:00.000Z",
      updatedAt: "2026-01-07T09:00:00.000Z"
    },
    {
      id: "svc-demo-traiteurs-2",
      providerId: "prov-demo-traiteurs-2",
      category: "traiteurs",
      title: "Buffet méditerranéen pour 150 invités",
      description: "Buffet chaud et froid, pâtisseries salées et équipe de service pour une réception de 150 personnes.",
      governorate: "Sfax",
      city: "Sfax",
      zone: "Centre",
      price: 45,
      currency: "TND",
      pricingUnit: "personne",
      availabilityNote: "Devis personnalisé selon la saison.",
      image: "images/providers/traiteurs-2-3.webp",
      rating: 4.7,
      reviewCount: 3,
      reviews: [
        {
          author: "Mariem",
          city: "Sfax",
          date: "2026-04-11",
          rating: 5,
          text: "Les options végétariennes ont été appréciées. La présentation du buffet était soignée."
        },
        {
          author: "Bilel",
          city: "Sousse",
          date: "2026-05-16",
          rating: 4,
          text: "Les pâtisseries salées ont eu beaucoup de succès. Le timing entre les services mériterait d’être un peu plus souple."
        },
        {
          author: "Sirine",
          city: "Monastir",
          date: "2026-06-06",
          rating: 5,
          text: "Les plats étaient généreux et servis à bonne température. Le service en salle a été discret et efficace."
        }
      ],
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:00:00.000Z",
      updatedAt: "2026-01-07T09:00:00.000Z"
    },
    {
      id: "svc-demo-traiteurs-3",
      providerId: "prov-demo-traiteurs-3",
      category: "traiteurs",
      title: "Dîner de mariage aux saveurs du Sud",
      description: "Couscous, grillades et douceurs du Sud servis à table, avec thé et café.",
      governorate: "Médenine",
      city: "Houmt Souk",
      zone: "Djerba",
      price: 42,
      currency: "TND",
      pricingUnit: "personne",
      availabilityNote: "Disponible à Djerba et dans le sud tunisien.",
      image: "images/providers/traiteurs-3-1.webp",
      rating: 4.3,
      reviewCount: 3,
      reviews: [
        {
          author: "Walid",
          city: "Houmt Souk",
          date: "2026-07-19",
          rating: 4,
          text: "Les pâtisseries salées ont eu beaucoup de succès. Le timing entre les services mériterait d’être un peu plus souple."
        },
        {
          author: "Ghada",
          city: "Djerba",
          date: "2026-08-23",
          rating: 5,
          text: "Les plats étaient généreux et servis à bonne température. Le service en salle a été discret et efficace."
        },
        {
          author: "Fares",
          city: "Mahdia",
          date: "2026-09-12",
          rating: 4,
          text: "Les options végétariennes ont été appréciées. La présentation du buffet était soignée."
        }
      ],
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:00:00.000Z",
      updatedAt: "2026-01-07T09:00:00.000Z"
    },
    {
      id: "svc-demo-musique-1",
      providerId: "prov-demo-musique-1",
      category: "musique-dj",
      title: "Orchestre oriental et animation de soirée",
      description: "Prestation de sept musiciens, répertoire arabe et variété, animation des entrées et du dîner.",
      governorate: "Sousse",
      city: "Sousse",
      zone: "Sahel",
      price: 1800,
      currency: "TND",
      pricingUnit: "forfait",
      availabilityNote: "Réservation conseillée 2 mois à l’avance.",
      image: "images/providers/musique-dj-1-1.webp",
      rating: 4.7,
      reviewCount: 3,
      reviews: [
        {
          author: "Leila",
          city: "Sousse",
          date: "2026-01-18",
          rating: 5,
          text: "L’orchestre a su faire danser toutes les générations. Le répertoire était varié et bien adapté à la soirée."
        },
        {
          author: "Anis",
          city: "Ariana",
          date: "2026-02-07",
          rating: 5,
          text: "Le son était équilibré, même dans une grande salle. L’entrée des mariés était très réussie."
        },
        {
          author: "Mariem",
          city: "Ben Arous",
          date: "2026-03-22",
          rating: 4,
          text: "Les musiciens ont répondu à nos demandes de dernière minute. La pause entre les sets a semblé un peu longue."
        }
      ],
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:00:00.000Z",
      updatedAt: "2026-01-07T09:00:00.000Z"
    },
    {
      id: "svc-demo-musique-2",
      providerId: "prov-demo-musique-2",
      category: "musique-dj",
      title: "DJ, sonorisation et éclairage de salle",
      description: "Set personnalisé, sonorisation et lumières pour une salle de 200 invités.",
      governorate: "Tunis",
      city: "Tunis",
      zone: "Grand Tunis",
      price: 900,
      currency: "TND",
      pricingUnit: "forfait",
      availabilityNote: "Disponibilité à confirmer selon la salle.",
      image: "images/providers/musique-dj-2-2.webp",
      rating: 4.7,
      reviewCount: 3,
      reviews: [
        {
          author: "Bilel",
          city: "Tunis",
          date: "2026-04-11",
          rating: 5,
          text: "Le son était équilibré, même dans une grande salle. L’entrée des mariés était très réussie."
        },
        {
          author: "Sirine",
          city: "Sousse",
          date: "2026-05-16",
          rating: 4,
          text: "Les musiciens ont répondu à nos demandes de dernière minute. La pause entre les sets a semblé un peu longue."
        },
        {
          author: "Walid",
          city: "Monastir",
          date: "2026-06-06",
          rating: 5,
          text: "L’orchestre a su faire danser toutes les générations. Le répertoire était varié et bien adapté à la soirée."
        }
      ],
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:00:00.000Z",
      updatedAt: "2026-01-07T09:00:00.000Z"
    },
    {
      id: "svc-demo-musique-3",
      providerId: "prov-demo-musique-3",
      category: "musique-dj",
      title: "Troupe traditionnelle et mezoued",
      description: "Animation traditionnelle avec mezoued, percussion et chants pour l’entrée des mariés.",
      governorate: "Nabeul",
      city: "Nabeul",
      zone: "Cap Bon",
      price: 1200,
      currency: "TND",
      pricingUnit: "forfait",
      availabilityNote: "Prestation en soirée, Cap Bon et Grand Tunis.",
      image: "images/providers/musique-dj-3-2.webp",
      rating: 4.3,
      reviewCount: 3,
      reviews: [
        {
          author: "Ghada",
          city: "Nabeul",
          date: "2026-07-19",
          rating: 4,
          text: "Les musiciens ont répondu à nos demandes de dernière minute. La pause entre les sets a semblé un peu longue."
        },
        {
          author: "Fares",
          city: "Djerba",
          date: "2026-08-23",
          rating: 5,
          text: "L’orchestre a su faire danser toutes les générations. Le répertoire était varié et bien adapté à la soirée."
        },
        {
          author: "Nour",
          city: "Mahdia",
          date: "2026-09-12",
          rating: 4,
          text: "Le son était équilibré, même dans une grande salle. L’entrée des mariés était très réussie."
        }
      ],
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:00:00.000Z",
      updatedAt: "2026-01-07T09:00:00.000Z"
    },
    {
      id: "svc-demo-photographes-1",
      providerId: "prov-demo-photographes-1",
      category: "photographes",
      title: "Reportage photo du jour J",
      description: "Couverture de la cérémonie et de la réception, sélection et retouches incluses.",
      governorate: "Sfax",
      city: "Sfax",
      zone: "Centre",
      price: 1400,
      currency: "TND",
      pricingUnit: "forfait",
      availabilityNote: "Livraison des photos sous 4 semaines.",
      image: "images/providers/photographes-1-1.webp",
      rating: 4.7,
      reviewCount: 3,
      reviews: [
        {
          author: "Mariem",
          city: "Sfax",
          date: "2026-01-18",
          rating: 5,
          text: "Les photos sont naturelles et lumineuses. Le photographe a su nous mettre à l’aise devant l’objectif."
        },
        {
          author: "Bilel",
          city: "Ariana",
          date: "2026-02-07",
          rating: 5,
          text: "Les moments forts de la cérémonie ont bien été captés. La galerie en ligne est simple à partager avec la famille."
        },
        {
          author: "Sirine",
          city: "Ben Arous",
          date: "2026-03-22",
          rating: 4,
          text: "Les retouches sont discrètes et fidèles. La livraison a pris quelques jours de plus que prévu."
        }
      ],
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:00:00.000Z",
      updatedAt: "2026-01-07T09:00:00.000Z"
    },
    {
      id: "svc-demo-photographes-2",
      providerId: "prov-demo-photographes-2",
      category: "photographes",
      title: "Séance couple et album premium",
      description: "Séance couple, reportage du jour J et album relié de 40 pages.",
      governorate: "Tunis",
      city: "Tunis",
      zone: "Grand Tunis",
      price: 1900,
      currency: "TND",
      pricingUnit: "forfait",
      availabilityNote: "Album imprimé inclus.",
      image: "images/providers/photographes-2-2.webp",
      rating: 4.7,
      reviewCount: 3,
      reviews: [
        {
          author: "Walid",
          city: "Tunis",
          date: "2026-04-11",
          rating: 5,
          text: "Les moments forts de la cérémonie ont bien été captés. La galerie en ligne est simple à partager avec la famille."
        },
        {
          author: "Ghada",
          city: "Sousse",
          date: "2026-05-16",
          rating: 4,
          text: "Les retouches sont discrètes et fidèles. La livraison a pris quelques jours de plus que prévu."
        },
        {
          author: "Fares",
          city: "Monastir",
          date: "2026-06-06",
          rating: 5,
          text: "Les photos sont naturelles et lumineuses. Le photographe a su nous mettre à l’aise devant l’objectif."
        }
      ],
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:00:00.000Z",
      updatedAt: "2026-01-07T09:00:00.000Z"
    },
    {
      id: "svc-demo-photographes-3",
      providerId: "prov-demo-photographes-3",
      category: "photographes",
      title: "Photo de mariage en extérieur",
      description: "Reportage en extérieur, tirages et galerie privée en ligne pour les mariés.",
      governorate: "Médenine",
      city: "Houmt Souk",
      zone: "Djerba",
      price: 1200,
      currency: "TND",
      pricingUnit: "forfait",
      availabilityNote: "Séance à l’aube ou au coucher du soleil.",
      image: "images/providers/photographes-3-1.webp",
      rating: 4.3,
      reviewCount: 3,
      reviews: [
        {
          author: "Nour",
          city: "Houmt Souk",
          date: "2026-07-19",
          rating: 4,
          text: "Les retouches sont discrètes et fidèles. La livraison a pris quelques jours de plus que prévu."
        },
        {
          author: "Sami",
          city: "Djerba",
          date: "2026-08-23",
          rating: 5,
          text: "Les photos sont naturelles et lumineuses. Le photographe a su nous mettre à l’aise devant l’objectif."
        },
        {
          author: "Hela",
          city: "Mahdia",
          date: "2026-09-12",
          rating: 4,
          text: "Les moments forts de la cérémonie ont bien été captés. La galerie en ligne est simple à partager avec la famille."
        }
      ],
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:00:00.000Z",
      updatedAt: "2026-01-07T09:00:00.000Z"
    },
    {
      id: "svc-demo-decoration-1",
      providerId: "prov-demo-decoration-1",
      category: "decoration",
      title: "Décoration florale et arche de cérémonie",
      description: "Arche, compositions florales et mise en scène de l’espace cérémonie.",
      governorate: "Nabeul",
      city: "Nabeul",
      zone: "Cap Bon",
      price: 1600,
      currency: "TND",
      pricingUnit: "forfait",
      availabilityNote: "Installation la veille de la cérémonie.",
      image: "images/providers/decoration-1-1.webp",
      rating: 4.7,
      reviewCount: 3,
      reviews: [
        {
          author: "Leila",
          city: "Nabeul",
          date: "2026-01-18",
          rating: 5,
          text: "Le décor était élégant et fidèle à ce que nous avions imaginé. L’arche florale a fait une très belle entrée de cérémonie."
        },
        {
          author: "Anis",
          city: "Ariana",
          date: "2026-02-07",
          rating: 5,
          text: "Les couleurs s’accordaient parfaitement avec la salle. L’installation a été terminée avant l’arrivée des invités."
        },
        {
          author: "Mariem",
          city: "Ben Arous",
          date: "2026-03-22",
          rating: 4,
          text: "Les centres de table étaient sobres et raffinés. Quelques fleurs ont fané en fin de soirée, sans conséquence."
        }
      ],
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:00:00.000Z",
      updatedAt: "2026-01-07T09:00:00.000Z"
    },
    {
      id: "svc-demo-decoration-2",
      providerId: "prov-demo-decoration-2",
      category: "decoration",
      title: "Scénographie de salle et tables d’honneur",
      description: "Décor complet de la salle, centres de table, éclairage d’ambiance et mur floral.",
      governorate: "Tunis",
      city: "Tunis",
      zone: "Grand Tunis",
      price: 2200,
      currency: "TND",
      pricingUnit: "forfait",
      availabilityNote: "Devis après visite de la salle.",
      image: "images/providers/decoration-2-2.webp",
      rating: 4.7,
      reviewCount: 3,
      reviews: [
        {
          author: "Bilel",
          city: "Tunis",
          date: "2026-04-11",
          rating: 5,
          text: "Les couleurs s’accordaient parfaitement avec la salle. L’installation a été terminée avant l’arrivée des invités."
        },
        {
          author: "Sirine",
          city: "Sousse",
          date: "2026-05-16",
          rating: 4,
          text: "Les centres de table étaient sobres et raffinés. Quelques fleurs ont fané en fin de soirée, sans conséquence."
        },
        {
          author: "Walid",
          city: "Monastir",
          date: "2026-06-06",
          rating: 5,
          text: "Le décor était élégant et fidèle à ce que nous avions imaginé. L’arche florale a fait une très belle entrée de cérémonie."
        }
      ],
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:00:00.000Z",
      updatedAt: "2026-01-07T09:00:00.000Z"
    },
    {
      id: "svc-demo-decoration-3",
      providerId: "prov-demo-decoration-3",
      category: "decoration",
      title: "Décor bohème pour réception en plein air",
      description: "Structures en bois, fleurs séchées et textiles pour un mariage en extérieur.",
      governorate: "Monastir",
      city: "Monastir",
      zone: "Sahel",
      price: 1400,
      currency: "TND",
      pricingUnit: "forfait",
      availabilityNote: "Installation possible en bord de mer.",
      image: "images/providers/decoration-3-1.webp",
      rating: 4.3,
      reviewCount: 3,
      reviews: [
        {
          author: "Ghada",
          city: "Monastir",
          date: "2026-07-19",
          rating: 4,
          text: "Les centres de table étaient sobres et raffinés. Quelques fleurs ont fané en fin de soirée, sans conséquence."
        },
        {
          author: "Fares",
          city: "Djerba",
          date: "2026-08-23",
          rating: 5,
          text: "Le décor était élégant et fidèle à ce que nous avions imaginé. L’arche florale a fait une très belle entrée de cérémonie."
        },
        {
          author: "Nour",
          city: "Mahdia",
          date: "2026-09-12",
          rating: 4,
          text: "Les couleurs s’accordaient parfaitement avec la salle. L’installation a été terminée avant l’arrivée des invités."
        }
      ],
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:00:00.000Z",
      updatedAt: "2026-01-07T09:00:00.000Z"
    },
    {
      id: "svc-demo-beaute-1",
      providerId: "prov-demo-beaute-1",
      category: "maquillage-beaute",
      title: "Maquillage mariée et essai inclus",
      description: "Mise en beauté, essai préalable et retouches jusqu’au soir du mariage.",
      governorate: "Monastir",
      city: "Monastir",
      zone: "Sahel",
      price: 450,
      currency: "TND",
      pricingUnit: "forfait",
      availabilityNote: "Essai à planifier 3 semaines avant.",
      image: "images/providers/maquillage-beaute-1.jpg",
      rating: 4.7,
      reviewCount: 3,
      reviews: [
        {
          author: "Fares",
          city: "Monastir",
          date: "2026-01-18",
          rating: 5,
          text: "Le maquillage a tenu toute la soirée sans retouches. L’essai nous a permis d’ajuster exactement le rendu souhaité."
        },
        {
          author: "Nour",
          city: "Ariana",
          date: "2026-02-07",
          rating: 5,
          text: "Le résultat était naturel et très photogénique. La mise en beauté a été ponctuelle et détendue."
        },
        {
          author: "Sami",
          city: "Ben Arous",
          date: "2026-03-22",
          rating: 4,
          text: "Les produits utilisés convenaient à ma peau sensible. Le rendu était un peu plus soutenu que lors de l’essai."
        }
      ],
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:00:00.000Z",
      updatedAt: "2026-01-07T09:00:00.000Z"
    },
    {
      id: "svc-demo-beaute-2",
      providerId: "prov-demo-beaute-2",
      category: "maquillage-beaute",
      title: "Maquillage et coiffure pour les mariés",
      description: "Forfait mariée avec coiffure, maquillage et accompagnement le jour J.",
      governorate: "Tunis",
      city: "Tunis",
      zone: "Grand Tunis",
      price: 600,
      currency: "TND",
      pricingUnit: "forfait",
      availabilityNote: "Forfait valable à domicile ou en studio.",
      image: "images/providers/maquillage-beaute-2-1.webp",
      rating: 4.7,
      reviewCount: 3,
      reviews: [
        {
          author: "Hela",
          city: "Tunis",
          date: "2026-04-11",
          rating: 5,
          text: "Le résultat était naturel et très photogénique. La mise en beauté a été ponctuelle et détendue."
        },
        {
          author: "Oussama",
          city: "Sousse",
          date: "2026-05-16",
          rating: 4,
          text: "Les produits utilisés convenaient à ma peau sensible. Le rendu était un peu plus soutenu que lors de l’essai."
        },
        {
          author: "Meriem",
          city: "Monastir",
          date: "2026-06-06",
          rating: 5,
          text: "Le maquillage a tenu toute la soirée sans retouches. L’essai nous a permis d’ajuster exactement le rendu souhaité."
        }
      ],
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:00:00.000Z",
      updatedAt: "2026-01-07T09:00:00.000Z"
    },
    {
      id: "svc-demo-beaute-3",
      providerId: "prov-demo-beaute-3",
      category: "maquillage-beaute",
      title: "Maquillage naturel et soin préparatoire",
      description: "Soin du visage, maquillage lumineux et kit de retouches pour la journée.",
      governorate: "Sousse",
      city: "Sousse",
      zone: "Sahel",
      price: 380,
      currency: "TND",
      pricingUnit: "forfait",
      availabilityNote: "Soin réalisé une semaine avant.",
      image: "images/providers/maquillage-beaute-3-1.webp",
      rating: 4.3,
      reviewCount: 3,
      reviews: [
        {
          author: "Achref",
          city: "Sousse",
          date: "2026-07-19",
          rating: 4,
          text: "Les produits utilisés convenaient à ma peau sensible. Le rendu était un peu plus soutenu que lors de l’essai."
        },
        {
          author: "Amira",
          city: "Djerba",
          date: "2026-08-23",
          rating: 5,
          text: "Le maquillage a tenu toute la soirée sans retouches. L’essai nous a permis d’ajuster exactement le rendu souhaité."
        },
        {
          author: "Yassine",
          city: "Mahdia",
          date: "2026-09-12",
          rating: 4,
          text: "Le résultat était naturel et très photogénique. La mise en beauté a été ponctuelle et détendue."
        }
      ],
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:00:00.000Z",
      updatedAt: "2026-01-07T09:00:00.000Z"
    },
    {
      id: "svc-demo-videastes-1",
      providerId: "prov-demo-videastes-1",
      category: "videastes",
      title: "Film de mariage et teaser",
      description: "Captation multi-caméras, teaser de deux minutes et film de vingt minutes.",
      governorate: "Sfax",
      city: "Sfax",
      zone: "Centre",
      price: 1600,
      currency: "TND",
      pricingUnit: "forfait",
      availabilityNote: "Livraison sous 6 semaines.",
      image: "images/providers/videastes-1.jpg",
      rating: 4.7,
      reviewCount: 3,
      reviews: [
        {
          author: "Hatem",
          city: "Sfax",
          date: "2026-01-18",
          rating: 5,
          text: "Le teaser résume très bien l’ambiance de la journée. Les images sont stables et le montage fluide."
        },
        {
          author: "Leila",
          city: "Ariana",
          date: "2026-02-07",
          rating: 5,
          text: "Le vidéaste a su se faire oublier pendant la cérémonie. Les plans drone apportent une belle perspective."
        },
        {
          author: "Anis",
          city: "Ben Arous",
          date: "2026-03-22",
          rating: 4,
          text: "Le son des discours est clair. Le film final est un peu long, mais très complet."
        }
      ],
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:00:00.000Z",
      updatedAt: "2026-01-07T09:00:00.000Z"
    },
    {
      id: "svc-demo-videastes-2",
      providerId: "prov-demo-videastes-2",
      category: "videastes",
      title: "Reportage vidéo et drone",
      description: "Équipe de deux vidéastes, plans drone et montage cinématique.",
      governorate: "Ariana",
      city: "Ariana",
      zone: "Grand Tunis",
      price: 2100,
      currency: "TND",
      pricingUnit: "forfait",
      availabilityNote: "Autorisation drone à prévoir selon le lieu.",
      image: "images/providers/videastes-2.jpg",
      rating: 4.7,
      reviewCount: 3,
      reviews: [
        {
          author: "Mariem",
          city: "Ariana",
          date: "2026-04-11",
          rating: 5,
          text: "Le vidéaste a su se faire oublier pendant la cérémonie. Les plans drone apportent une belle perspective."
        },
        {
          author: "Bilel",
          city: "Sousse",
          date: "2026-05-16",
          rating: 4,
          text: "Le son des discours est clair. Le film final est un peu long, mais très complet."
        },
        {
          author: "Sirine",
          city: "Monastir",
          date: "2026-06-06",
          rating: 5,
          text: "Le teaser résume très bien l’ambiance de la journée. Les images sont stables et le montage fluide."
        }
      ],
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:00:00.000Z",
      updatedAt: "2026-01-07T09:00:00.000Z"
    },
    {
      id: "svc-demo-videastes-3",
      providerId: "prov-demo-videastes-3",
      category: "videastes",
      title: "Teaser et film de cérémonie",
      description: "Couverture de la cérémonie, interviews de proches et teaser pour les réseaux.",
      governorate: "Nabeul",
      city: "Hammamet",
      zone: "Cap Bon",
      price: 1300,
      currency: "TND",
      pricingUnit: "forfait",
      availabilityNote: "Formats verticaux inclus.",
      image: "images/providers/videastes-3.jpg",
      rating: 4.3,
      reviewCount: 3,
      reviews: [
        {
          author: "Walid",
          city: "Hammamet",
          date: "2026-07-19",
          rating: 4,
          text: "Le son des discours est clair. Le film final est un peu long, mais très complet."
        },
        {
          author: "Ghada",
          city: "Djerba",
          date: "2026-08-23",
          rating: 5,
          text: "Le teaser résume très bien l’ambiance de la journée. Les images sont stables et le montage fluide."
        },
        {
          author: "Fares",
          city: "Mahdia",
          date: "2026-09-12",
          rating: 4,
          text: "Le vidéaste a su se faire oublier pendant la cérémonie. Les plans drone apportent une belle perspective."
        }
      ],
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:00:00.000Z",
      updatedAt: "2026-01-07T09:00:00.000Z"
    },
    {
      id: "svc-demo-voitures-1",
      providerId: "prov-demo-voitures-1",
      category: "voitures-de-mariage",
      title: "Berline de prestige avec chauffeur",
      description: "Berline décorée, chauffeur en tenue et trajet aller-retour entre domicile et salle.",
      governorate: "Ben Arous",
      city: "Ben Arous",
      zone: "Grand Tunis",
      price: 450,
      currency: "TND",
      pricingUnit: "forfait",
      availabilityNote: "Décoration florale en option.",
      image: "images/providers/voitures-de-mariage-1-1.webp",
      rating: 4.7,
      reviewCount: 3,
      reviews: [
        {
          author: "Sami",
          city: "Ben Arous",
          date: "2026-01-18",
          rating: 5,
          text: "La voiture était impeccable et décorée avec goût. Le chauffeur est arrivé à l’heure et a été très professionnel."
        },
        {
          author: "Hela",
          city: "Ariana",
          date: "2026-02-07",
          rating: 5,
          text: "Le trajet entre la maison et la salle s’est fait sans stress. Le véhicule correspondait exactement aux photos."
        },
        {
          author: "Oussama",
          city: "Ben Arous",
          date: "2026-03-22",
          rating: 4,
          text: "La décoration florale a tenu toute la journée. Le retour de soirée a été un peu tardif."
        }
      ],
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:00:00.000Z",
      updatedAt: "2026-01-07T09:00:00.000Z"
    },
    {
      id: "svc-demo-voitures-2",
      providerId: "prov-demo-voitures-2",
      category: "voitures-de-mariage",
      title: "Voiture ancienne pour le cortège",
      description: "Voiture de collection, décoration florale et chauffeur pour la journée.",
      governorate: "Tunis",
      city: "Tunis",
      zone: "Grand Tunis",
      price: 700,
      currency: "TND",
      pricingUnit: "forfait",
      availabilityNote: "Véhicule disponible sur réservation.",
      image: "images/providers/voitures-de-mariage-2-1.webp",
      rating: 4.7,
      reviewCount: 3,
      reviews: [
        {
          author: "Meriem",
          city: "Tunis",
          date: "2026-04-11",
          rating: 5,
          text: "Le trajet entre la maison et la salle s’est fait sans stress. Le véhicule correspondait exactement aux photos."
        },
        {
          author: "Achref",
          city: "Sousse",
          date: "2026-05-16",
          rating: 4,
          text: "La décoration florale a tenu toute la journée. Le retour de soirée a été un peu tardif."
        },
        {
          author: "Amira",
          city: "Monastir",
          date: "2026-06-06",
          rating: 5,
          text: "La voiture était impeccable et décorée avec goût. Le chauffeur est arrivé à l’heure et a été très professionnel."
        }
      ],
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:00:00.000Z",
      updatedAt: "2026-01-07T09:00:00.000Z"
    },
    {
      id: "svc-demo-voitures-3",
      providerId: "prov-demo-voitures-3",
      category: "voitures-de-mariage",
      title: "Limousine et cortège de 3 véhicules",
      description: "Limousine pour les mariés et deux voitures pour la famille.",
      governorate: "Sousse",
      city: "Sousse",
      zone: "Sahel",
      price: 1200,
      currency: "TND",
      pricingUnit: "forfait",
      availabilityNote: "Cortège disponible en soirée.",
      image: "images/providers/voitures-de-mariage-3-1.webp",
      rating: 4.3,
      reviewCount: 3,
      reviews: [
        {
          author: "Yassine",
          city: "Sousse",
          date: "2026-07-19",
          rating: 4,
          text: "La décoration florale a tenu toute la journée. Le retour de soirée a été un peu tardif."
        },
        {
          author: "Salma",
          city: "Djerba",
          date: "2026-08-23",
          rating: 5,
          text: "La voiture était impeccable et décorée avec goût. Le chauffeur est arrivé à l’heure et a été très professionnel."
        },
        {
          author: "Mehdi",
          city: "Mahdia",
          date: "2026-09-12",
          rating: 4,
          text: "Le trajet entre la maison et la salle s’est fait sans stress. Le véhicule correspondait exactement aux photos."
        }
      ],
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:00:00.000Z",
      updatedAt: "2026-01-07T09:00:00.000Z"
    },
    {
      id: "svc-demo-patisseries-1",
      providerId: "prov-demo-patisseries-1",
      category: "patisseries-gateaux",
      title: "Pièce montée et assortiment de pâtisseries",
      description: "Wedding cake à trois étages et plateau de pâtisseries tunisiennes.",
      governorate: "Nabeul",
      city: "Nabeul",
      zone: "Cap Bon",
      price: 650,
      currency: "TND",
      pricingUnit: "forfait",
      availabilityNote: "Commande 2 semaines à l’avance.",
      image: "images/providers/patisseries-gateaux-1-1.webp",
      rating: 4.7,
      reviewCount: 3,
      reviews: [
        {
          author: "Sami",
          city: "Nabeul",
          date: "2026-01-18",
          rating: 5,
          text: "La pièce montée était aussi belle que délicieuse. Les pâtisseries étaient fraîches et bien présentées."
        },
        {
          author: "Hela",
          city: "Ariana",
          date: "2026-02-07",
          rating: 5,
          text: "Le gâteau avait exactement le goût demandé. La livraison en salle s’est faite à l’heure."
        },
        {
          author: "Oussama",
          city: "Ben Arous",
          date: "2026-03-22",
          rating: 4,
          text: "Les portions étaient généreuses pour les invités. Le décor du gâteau était un peu différent de la maquette."
        }
      ],
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:00:00.000Z",
      updatedAt: "2026-01-07T09:00:00.000Z"
    },
    {
      id: "svc-demo-patisseries-2",
      providerId: "prov-demo-patisseries-2",
      category: "patisseries-gateaux",
      title: "Gâteau de mariage personnalisé",
      description: "Gâteau sur mesure, décor floral et livraison en salle.",
      governorate: "Sfax",
      city: "Sfax",
      zone: "Centre",
      price: 480,
      currency: "TND",
      pricingUnit: "forfait",
      availabilityNote: "Dégustation sur rendez-vous.",
      image: "images/providers/patisseries-gateaux-2-1.webp",
      rating: 4.7,
      reviewCount: 3,
      reviews: [
        {
          author: "Meriem",
          city: "Sfax",
          date: "2026-04-11",
          rating: 5,
          text: "Le gâteau avait exactement le goût demandé. La livraison en salle s’est faite à l’heure."
        },
        {
          author: "Achref",
          city: "Sousse",
          date: "2026-05-16",
          rating: 4,
          text: "Les portions étaient généreuses pour les invités. Le décor du gâteau était un peu différent de la maquette."
        },
        {
          author: "Amira",
          city: "Monastir",
          date: "2026-06-06",
          rating: 5,
          text: "La pièce montée était aussi belle que délicieuse. Les pâtisseries étaient fraîches et bien présentées."
        }
      ],
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:00:00.000Z",
      updatedAt: "2026-01-07T09:00:00.000Z"
    },
    {
      id: "svc-demo-patisseries-3",
      providerId: "prov-demo-patisseries-3",
      category: "patisseries-gateaux",
      title: "Buffet de douceurs pour 150 invités",
      description: "Assortiment de mignardises, pièce montée et présentation en buffet.",
      governorate: "Tunis",
      city: "Tunis",
      zone: "Grand Tunis",
      price: 900,
      currency: "TND",
      pricingUnit: "forfait",
      availabilityNote: "Livraison et installation incluses.",
      image: "images/providers/patisseries-gateaux-3-1.webp",
      rating: 4.3,
      reviewCount: 3,
      reviews: [
        {
          author: "Yassine",
          city: "Tunis",
          date: "2026-07-19",
          rating: 4,
          text: "Les portions étaient généreuses pour les invités. Le décor du gâteau était un peu différent de la maquette."
        },
        {
          author: "Salma",
          city: "Djerba",
          date: "2026-08-23",
          rating: 5,
          text: "La pièce montée était aussi belle que délicieuse. Les pâtisseries étaient fraîches et bien présentées."
        },
        {
          author: "Mehdi",
          city: "Mahdia",
          date: "2026-09-12",
          rating: 4,
          text: "Le gâteau avait exactement le goût demandé. La livraison en salle s’est faite à l’heure."
        }
      ],
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:00:00.000Z",
      updatedAt: "2026-01-07T09:00:00.000Z"
    },
    {
      id: "svc-demo-robes-1",
      providerId: "prov-demo-robes-1",
      category: "robes-de-mariee",
      title: "Robe de mariée sur mesure",
      description: "Création sur mesure, trois essayages et retouches incluses.",
      governorate: "Sfax",
      city: "Sfax",
      zone: "Centre",
      price: 1800,
      currency: "TND",
      pricingUnit: "forfait",
      availabilityNote: "Délai de création de 3 mois.",
      image: "images/providers/robes-de-mariee-1-1.webp",
      rating: 4.7,
      reviewCount: 3,
      reviews: [
        {
          author: "Walid",
          city: "Sfax",
          date: "2026-01-18",
          rating: 5,
          text: "La robe était confortable et superbement finie. Les essayages ont été bien organisés."
        },
        {
          author: "Ghada",
          city: "Ariana",
          date: "2026-02-07",
          rating: 5,
          text: "Les retouches ont été faites rapidement. Le tissu tombait parfaitement."
        },
        {
          author: "Fares",
          city: "Ben Arous",
          date: "2026-03-22",
          rating: 4,
          text: "Les conseils de l’atelier nous ont beaucoup aidés. Le délai de retouche a été un peu juste avant le jour J."
        }
      ],
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:00:00.000Z",
      updatedAt: "2026-01-07T09:00:00.000Z"
    },
    {
      id: "svc-demo-robes-2",
      providerId: "prov-demo-robes-2",
      category: "robes-de-mariee",
      title: "Location de robe de mariée",
      description: "Robe de collection en location, nettoyage et retouches légères.",
      governorate: "Tunis",
      city: "Tunis",
      zone: "Grand Tunis",
      price: 900,
      currency: "TND",
      pricingUnit: "forfait",
      availabilityNote: "Caution demandée à la réservation.",
      image: "images/providers/robes-de-mariee-2-1.webp",
      rating: 4.7,
      reviewCount: 3,
      reviews: [
        {
          author: "Nour",
          city: "Tunis",
          date: "2026-04-11",
          rating: 5,
          text: "Les retouches ont été faites rapidement. Le tissu tombait parfaitement."
        },
        {
          author: "Sami",
          city: "Sousse",
          date: "2026-05-16",
          rating: 4,
          text: "Les conseils de l’atelier nous ont beaucoup aidés. Le délai de retouche a été un peu juste avant le jour J."
        },
        {
          author: "Hela",
          city: "Monastir",
          date: "2026-06-06",
          rating: 5,
          text: "La robe était confortable et superbement finie. Les essayages ont été bien organisés."
        }
      ],
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:00:00.000Z",
      updatedAt: "2026-01-07T09:00:00.000Z"
    },
    {
      id: "svc-demo-robes-3",
      providerId: "prov-demo-robes-3",
      category: "robes-de-mariee",
      title: "Robe sirène et voile brodé",
      description: "Robe sirène, voile brodé et accessoires pour le jour J.",
      governorate: "Sousse",
      city: "Sousse",
      zone: "Sahel",
      price: 1500,
      currency: "TND",
      pricingUnit: "forfait",
      availabilityNote: "Essayage sur rendez-vous.",
      image: "images/providers/robes-de-mariee-3-1.webp",
      rating: 4.3,
      reviewCount: 3,
      reviews: [
        {
          author: "Oussama",
          city: "Sousse",
          date: "2026-07-19",
          rating: 4,
          text: "Les conseils de l’atelier nous ont beaucoup aidés. Le délai de retouche a été un peu juste avant le jour J."
        },
        {
          author: "Meriem",
          city: "Djerba",
          date: "2026-08-23",
          rating: 5,
          text: "La robe était confortable et superbement finie. Les essayages ont été bien organisés."
        },
        {
          author: "Achref",
          city: "Mahdia",
          date: "2026-09-12",
          rating: 4,
          text: "Les retouches ont été faites rapidement. Le tissu tombait parfaitement."
        }
      ],
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:00:00.000Z",
      updatedAt: "2026-01-07T09:00:00.000Z"
    },
    {
      id: "svc-demo-coiffeurs-1",
      providerId: "prov-demo-coiffeurs-1",
      category: "coiffeurs",
      title: "Chignon de mariée et essai",
      description: "Chignon sculpté, essai préalable et fixation longue tenue.",
      governorate: "Tunis",
      city: "Tunis",
      zone: "Grand Tunis",
      price: 280,
      currency: "TND",
      pricingUnit: "forfait",
      availabilityNote: "Essai inclus dans le forfait.",
      image: "images/providers/coiffeurs-1.jpg",
      rating: 4.7,
      reviewCount: 3,
      reviews: [
        {
          author: "Hatem",
          city: "Tunis",
          date: "2026-01-18",
          rating: 5,
          text: "Le chignon a tenu toute la nuit sans bouger. La coiffeuse a écouté mes envies et proposé de bonnes idées."
        },
        {
          author: "Leila",
          city: "Ariana",
          date: "2026-02-07",
          rating: 5,
          text: "L’essai a permis de valider la coiffure sereinement. Le rendu était élégant et naturel."
        },
        {
          author: "Anis",
          city: "Ben Arous",
          date: "2026-03-22",
          rating: 4,
          text: "Le rendez-vous a commencé à l’heure. La fixation a demandé quelques retouches en fin de soirée."
        }
      ],
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:00:00.000Z",
      updatedAt: "2026-01-07T09:00:00.000Z"
    },
    {
      id: "svc-demo-coiffeurs-2",
      providerId: "prov-demo-coiffeurs-2",
      category: "coiffeurs",
      title: "Coiffure mariée et accompagnement",
      description: "Coiffure sur mesure, accessoires et retouches avant la cérémonie.",
      governorate: "Monastir",
      city: "Monastir",
      zone: "Sahel",
      price: 320,
      currency: "TND",
      pricingUnit: "forfait",
      availabilityNote: "Déplacement inclus à Monastir.",
      image: "images/providers/coiffeurs-2.jpg",
      rating: 4.7,
      reviewCount: 3,
      reviews: [
        {
          author: "Mariem",
          city: "Monastir",
          date: "2026-04-11",
          rating: 5,
          text: "L’essai a permis de valider la coiffure sereinement. Le rendu était élégant et naturel."
        },
        {
          author: "Bilel",
          city: "Sousse",
          date: "2026-05-16",
          rating: 4,
          text: "Le rendez-vous a commencé à l’heure. La fixation a demandé quelques retouches en fin de soirée."
        },
        {
          author: "Sirine",
          city: "Monastir",
          date: "2026-06-06",
          rating: 5,
          text: "Le chignon a tenu toute la nuit sans bouger. La coiffeuse a écouté mes envies et proposé de bonnes idées."
        }
      ],
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:00:00.000Z",
      updatedAt: "2026-01-07T09:00:00.000Z"
    },
    {
      id: "svc-demo-coiffeurs-3",
      providerId: "prov-demo-coiffeurs-3",
      category: "coiffeurs",
      title: "Chignon souple et soin capillaire",
      description: "Soin, brushing et chignon souple pour la mariée.",
      governorate: "Sfax",
      city: "Sfax",
      zone: "Centre",
      price: 240,
      currency: "TND",
      pricingUnit: "forfait",
      availabilityNote: "Forfait valable en salon.",
      image: "images/providers/coiffeurs-3.jpg",
      rating: 4.3,
      reviewCount: 3,
      reviews: [
        {
          author: "Walid",
          city: "Sfax",
          date: "2026-07-19",
          rating: 4,
          text: "Le rendez-vous a commencé à l’heure. La fixation a demandé quelques retouches en fin de soirée."
        },
        {
          author: "Ghada",
          city: "Djerba",
          date: "2026-08-23",
          rating: 5,
          text: "Le chignon a tenu toute la nuit sans bouger. La coiffeuse a écouté mes envies et proposé de bonnes idées."
        },
        {
          author: "Fares",
          city: "Mahdia",
          date: "2026-09-12",
          rating: 4,
          text: "L’essai a permis de valider la coiffure sereinement. Le rendu était élégant et naturel."
        }
      ],
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:00:00.000Z",
      updatedAt: "2026-01-07T09:00:00.000Z"
    },
    {
      id: "svc-demo-autres-1",
      providerId: "prov-demo-autres-1",
      category: "autres-services",
      title: "Faire-part et papeterie de mariage",
      description: "Faire-part, menus, marque-places et calligraphie personnalisée.",
      governorate: "Médenine",
      city: "Médenine",
      zone: "Djerba",
      price: 350,
      currency: "TND",
      pricingUnit: "forfait",
      availabilityNote: "Maquette offerte avant impression.",
      image: "images/providers/autres-services-1.jpg",
      rating: 4.7,
      reviewCount: 3,
      reviews: [
        {
          author: "Walid",
          city: "Médenine",
          date: "2026-01-18",
          rating: 5,
          text: "Les faire-part étaient raffinés et bien imprimés. La calligraphie a donné une vraie personnalité aux menus."
        },
        {
          author: "Ghada",
          city: "Ariana",
          date: "2026-02-07",
          rating: 5,
          text: "Le décor de henné était traditionnel et soigné. Les cadeaux invités ont été très appréciés."
        },
        {
          author: "Fares",
          city: "Ben Arous",
          date: "2026-03-22",
          rating: 4,
          text: "La livraison a respecté le délai annoncé. Quelques étiquettes étaient légèrement différentes en couleur."
        }
      ],
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:00:00.000Z",
      updatedAt: "2026-01-07T09:00:00.000Z"
    },
    {
      id: "svc-demo-autres-2",
      providerId: "prov-demo-autres-2",
      category: "autres-services",
      title: "Animation henné et cérémonie traditionnelle",
      description: "Décor de henné, animation et accompagnement de la cérémonie.",
      governorate: "Tunis",
      city: "Tunis",
      zone: "Grand Tunis",
      price: 500,
      currency: "TND",
      pricingUnit: "forfait",
      availabilityNote: "Décor installé à domicile.",
      image: "images/providers/autres-services-2.jpg",
      rating: 4.7,
      reviewCount: 3,
      reviews: [
        {
          author: "Nour",
          city: "Tunis",
          date: "2026-04-11",
          rating: 5,
          text: "Le décor de henné était traditionnel et soigné. Les cadeaux invités ont été très appréciés."
        },
        {
          author: "Sami",
          city: "Sousse",
          date: "2026-05-16",
          rating: 4,
          text: "La livraison a respecté le délai annoncé. Quelques étiquettes étaient légèrement différentes en couleur."
        },
        {
          author: "Hela",
          city: "Monastir",
          date: "2026-06-06",
          rating: 5,
          text: "Les faire-part étaient raffinés et bien imprimés. La calligraphie a donné une vraie personnalité aux menus."
        }
      ],
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:00:00.000Z",
      updatedAt: "2026-01-07T09:00:00.000Z"
    },
    {
      id: "svc-demo-autres-3",
      providerId: "prov-demo-autres-3",
      category: "autres-services",
      title: "Outia et cadeaux invités",
      description: "Plateaux d’outia, emballages et étiquettes personnalisées.",
      governorate: "Nabeul",
      city: "Nabeul",
      zone: "Cap Bon",
      price: 420,
      currency: "TND",
      pricingUnit: "forfait",
      availabilityNote: "Commande minimum de 20 plateaux.",
      image: "images/providers/autres-services-3.jpg",
      rating: 4.3,
      reviewCount: 3,
      reviews: [
        {
          author: "Oussama",
          city: "Nabeul",
          date: "2026-07-19",
          rating: 4,
          text: "La livraison a respecté le délai annoncé. Quelques étiquettes étaient légèrement différentes en couleur."
        },
        {
          author: "Meriem",
          city: "Djerba",
          date: "2026-08-23",
          rating: 5,
          text: "Les faire-part étaient raffinés et bien imprimés. La calligraphie a donné une vraie personnalité aux menus."
        },
        {
          author: "Achref",
          city: "Mahdia",
          date: "2026-09-12",
          rating: 4,
          text: "Le décor de henné était traditionnel et soigné. Les cadeaux invités ont été très appréciés."
        }
      ],
      status: "published",
      demo: true,
      createdAt: "2026-01-07T09:00:00.000Z",
      updatedAt: "2026-01-07T09:00:00.000Z"
    }
  ];

  function governorateSlug(value) {
    return String(value || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }

  var categoryBySlug = {};
  CATEGORIES.forEach(function (category) {
    categoryBySlug[category.slug] = category;
  });

  var governorateBySlug = {};
  GOVERNORATES.forEach(function (governorate) {
    governorateBySlug[governorateSlug(governorate)] = governorate;
  });

  return {
    CATEGORIES: CATEGORIES,
    CATEGORY_BY_SLUG: categoryBySlug,
    GOVERNORATES: GOVERNORATES,
    GOVERNORATE_BY_SLUG: governorateBySlug,
    governorateSlug: governorateSlug,
    PRICING_UNITS: PRICING_UNITS,
    ILLUSTRATIONS: ILLUSTRATIONS,
    DEMO_PASSWORD: DEMO_PASSWORD,
    DEMO_ACCOUNTS: DEMO_ACCOUNTS,
    DEMO_USERS: DEMO_USERS,
    DEMO_PROVIDERS: DEMO_PROVIDERS,
    DEMO_SERVICES: DEMO_SERVICES,
    DEMO_SEED_VERSION: "2026-12-02-v5"
  };
})();
