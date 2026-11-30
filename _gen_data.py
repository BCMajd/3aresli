# -*- coding: utf-8 -*-
"""Rebuild data.js with 36 distinct demo providers (3 per category)."""
from pathlib import Path
import io, json, sys

sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding="utf-8")

DATA = {
    "salles-de-mariage": {
        "short": "salles",
        "user": "usr-demo-salle",
        "providers": [
            ("Dar El Firdaws", "Tunis", "Tunis", "Grand Tunis",
             "Salle de réception de 200 places au cœur de Tunis, avec patio andalou, espace cérémonie et piste de danse.",
             "Salle de réception avec patio andalou",
             "Location de la salle pour 200 invités : patio, espace cérémonie, piste de danse et loges pour les mariés.",
             3200, "forfait", "Disponibilité indicative pour 2027 : nous consulter."),
            ("Les Terrasses de Yasmine", "Hammamet", "Nabeul", "Cap Bon",
             "Terrasse panoramique face à la baie de Hammamet, salon climatisé et hébergement pour les mariés.",
             "Réception en terrasse face à la mer",
             "Privatisation de la terrasse et du salon pour 180 invités, avec vue mer et suite pour les mariés.",
             4800, "forfait", "Disponibilités de mai à octobre."),
            ("Domaine El Bahr", "Sousse", "Sousse", "Sahel",
             "Domaine clos avec jardin, piscine et grande tente pour recevoir jusqu’à 300 invités.",
             "Domaine privatif avec jardin et piscine",
             "Location du domaine pour une journée : jardin, piscine, tente de réception et parking privé.",
             5500, "forfait", "Visites sur rendez-vous."),
        ],
        "reviews": [
            "La salle était lumineuse et parfaitement préparée pour la réception.",
            "L’équipe a respecté le plan de table et nos horaires.",
            "Le patio a beaucoup plu aux invités.",
            "Les échanges avant le jour J ont été simples et rapides.",
            "La piste de danse était très bien placée.",
            "Un peu d’attente à l’installation, mais le résultat était au rendez-vous.",
        ],
    },
    "traiteurs": {
        "short": "traiteurs",
        "user": "usr-demo-traiteur",
        "providers": [
            ("Table & Saveurs", "Ariana", "Ariana", "Grand Tunis",
             "Traiteur de quartier spécialisé dans les menus tunisiens servis à table, avec options végétariennes.",
             "Menu tunisien servi à table",
             "Menu complet en cinq services pour 120 invités, avec service en salle et option végétarienne.",
             38, "personne", "Commande à confirmer 3 semaines avant la date."),
            ("Dar Zitouna Traiteur", "Sfax", "Sfax", "Centre",
             "Cuisine méditerranéenne et buffets pour les réceptions de plus de 150 invités.",
             "Buffet méditerranéen pour 150 invités",
             "Buffet chaud et froid, pâtisseries salées et équipe de service pour une réception de 150 personnes.",
             45, "personne", "Devis personnalisé selon la saison."),
            ("Cuisine de Djerba", "Houmt Souk", "Médenine", "Djerba",
             "Saveurs du Sud, couscous et grillades pour les mariages de Djerba et du continent.",
             "Dîner de mariage aux saveurs du Sud",
             "Couscous, grillades et douceurs du Sud servis à table, avec thé et café.",
             42, "personne", "Disponible à Djerba et dans le sud tunisien."),
        ],
        "reviews": [
            "Les plats étaient généreux et servis à bonne température.",
            "Le service en salle a été discret et efficace.",
            "Les options végétariennes ont été appréciées.",
            "La présentation du buffet était soignée.",
            "Les pâtisseries salées ont eu beaucoup de succès.",
            "Le timing entre les services mériterait d’être un peu plus souple.",
        ],
    },
    "musique-dj": {
        "short": "musique",
        "user": "usr-demo-musique",
        "providers": [
            ("Orchestre Nour", "Sousse", "Sousse", "Sahel",
             "Formation de sept musiciens pour les soirées de mariage, du malouf à la variété.",
             "Orchestre oriental et animation de soirée",
             "Prestation de sept musiciens, répertoire arabe et variété, animation des entrées et du dîner.",
             1800, "forfait", "Réservation conseillée 2 mois à l’avance."),
            ("DJ Carthage", "Tunis", "Tunis", "Grand Tunis",
             "DJ et sonorisation pour les réceptions du Grand Tunis, avec éclairage de salle.",
             "DJ, sonorisation et éclairage de salle",
             "Set personnalisé, sonorisation et lumières pour une salle de 200 invités.",
             900, "forfait", "Disponibilité à confirmer selon la salle."),
            ("Troupe El Mezoued", "Nabeul", "Nabeul", "Cap Bon",
             "Troupe traditionnelle de mezoued et percussion pour l’entrée des mariés.",
             "Troupe traditionnelle et mezoued",
             "Animation traditionnelle avec mezoued, percussion et chants pour l’entrée des mariés.",
             1200, "forfait", "Prestation en soirée, Cap Bon et Grand Tunis."),
        ],
        "reviews": [
            "L’orchestre a su faire danser toutes les générations.",
            "Le répertoire était varié et bien adapté à la soirée.",
            "Le son était équilibré, même dans une grande salle.",
            "L’entrée des mariés était très réussie.",
            "Les musiciens ont répondu à nos demandes de dernière minute.",
            "La pause entre les sets a semblé un peu longue.",
        ],
    },
    "photographes": {
        "short": "photographes",
        "user": "usr-demo-studio",
        "providers": [
            ("Studio Lumière", "Sfax", "Sfax", "Centre",
             "Studio photo de mariage à Sfax, spécialisé dans les reportages de cérémonie et de réception.",
             "Reportage photo du jour J",
             "Couverture de la cérémonie et de la réception, sélection et retouches incluses.",
             1400, "forfait", "Livraison des photos sous 4 semaines."),
            ("Regard de Carthage", "Tunis", "Tunis", "Grand Tunis",
             "Photographe de mariage à Tunis, entre reportage documentaire et portraits posés.",
             "Séance couple et album premium",
             "Séance couple, reportage du jour J et album relié de 40 pages.",
             1900, "forfait", "Album imprimé inclus."),
            ("Studio Djerba", "Houmt Souk", "Médenine", "Djerba",
             "Reportages photo en extérieur sur les plages et dans les villages de Djerba.",
             "Photo de mariage en extérieur",
             "Reportage en extérieur, tirages et galerie privée en ligne pour les mariés.",
             1200, "forfait", "Séance à l’aube ou au coucher du soleil."),
        ],
        "reviews": [
            "Les photos sont naturelles et lumineuses.",
            "Le photographe a su nous mettre à l’aise devant l’objectif.",
            "Les moments forts de la cérémonie ont bien été captés.",
            "La galerie en ligne est simple à partager avec la famille.",
            "Les retouches sont discrètes et fidèles.",
            "La livraison a pris quelques jours de plus que prévu.",
        ],
    },
    "decoration": {
        "short": "decoration",
        "user": "usr-demo-celebrations",
        "providers": [
            ("Atelier Célébrations", "Nabeul", "Nabeul", "Cap Bon",
             "Atelier de décoration florale et de scénographie pour les cérémonies et réceptions.",
             "Décoration florale et arche de cérémonie",
             "Arche, compositions florales et mise en scène de l’espace cérémonie.",
             1600, "forfait", "Installation la veille de la cérémonie."),
            ("Maison El Warda", "Tunis", "Tunis", "Grand Tunis",
             "Décoratrice spécialisée dans les salles de réception et les tables d’honneur.",
             "Scénographie de salle et tables d’honneur",
             "Décor complet de la salle, centres de table, éclairage d’ambiance et mur floral.",
             2200, "forfait", "Devis après visite de la salle."),
            ("Studio Sable & Fleurs", "Monastir", "Monastir", "Sahel",
             "Décors bohèmes et naturels pour les mariages en plein air sur la côte du Sahel.",
             "Décor bohème pour réception en plein air",
             "Structures en bois, fleurs séchées et textiles pour un mariage en extérieur.",
             1400, "forfait", "Installation possible en bord de mer."),
        ],
        "reviews": [
            "Le décor était élégant et fidèle à ce que nous avions imaginé.",
            "L’arche florale a fait une très belle entrée de cérémonie.",
            "Les couleurs s’accordaient parfaitement avec la salle.",
            "L’installation a été terminée avant l’arrivée des invités.",
            "Les centres de table étaient sobres et raffinés.",
            "Quelques fleurs ont fané en fin de soirée, sans conséquence.",
        ],
    },
    "maquillage-beaute": {
        "short": "beaute",
        "user": "usr-demo-beaute",
        "providers": [
            ("Atelier Éclat", "Monastir", "Monastir", "Sahel",
             "Maquilleuse professionnelle pour les mariées, avec essai et accompagnement jusqu’au soir.",
             "Maquillage mariée et essai inclus",
             "Mise en beauté, essai préalable et retouches jusqu’au soir du mariage.",
             450, "forfait", "Essai à planifier 3 semaines avant."),
            ("Beauté by Ines", "Tunis", "Tunis", "Grand Tunis",
             "Studio beauté à Tunis proposant maquillage et coiffure pour les mariés.",
             "Maquillage et coiffure pour les mariés",
             "Forfait mariée avec coiffure, maquillage et accompagnement le jour J.",
             600, "forfait", "Forfait valable à domicile ou en studio."),
            ("Studio Rose", "Sousse", "Sousse", "Sahel",
             "Soins du visage et maquillage naturel pour un rendu lumineux sur les photos.",
             "Maquillage naturel et soin préparatoire",
             "Soin du visage, maquillage lumineux et kit de retouches pour la journée.",
             380, "forfait", "Soin réalisé une semaine avant."),
        ],
        "reviews": [
            "Le maquillage a tenu toute la soirée sans retouches.",
            "L’essai nous a permis d’ajuster exactement le rendu souhaité.",
            "Le résultat était naturel et très photogénique.",
            "La mise en beauté a été ponctuelle et détendue.",
            "Les produits utilisés convenaient à ma peau sensible.",
            "Le rendu était un peu plus soutenu que lors de l’essai.",
        ],
    },
    "videastes": {
        "short": "videastes",
        "user": "usr-demo-video",
        "providers": [
            ("Regard Filmé", "Sfax", "Sfax", "Centre",
             "Vidéaste de mariage à Sfax, spécialisé dans les films de cérémonie et les teasers.",
             "Film de mariage et teaser",
             "Captation multi-caméras, teaser de deux minutes et film de vingt minutes.",
             1600, "forfait", "Livraison sous 6 semaines."),
            ("Ciné Carthage", "Ariana", "Ariana", "Grand Tunis",
             "Équipe de deux vidéastes et pilote de drone pour les mariages du Grand Tunis.",
             "Reportage vidéo et drone",
             "Équipe de deux vidéastes, plans drone et montage cinématique.",
             2100, "forfait", "Autorisation drone à prévoir selon le lieu."),
            ("Studio Yasmine", "Hammamet", "Nabeul", "Cap Bon",
             "Films de mariage et contenus courts pour les réseaux sociaux, à Hammamet et au Cap Bon.",
             "Teaser et film de cérémonie",
             "Couverture de la cérémonie, interviews de proches et teaser pour les réseaux.",
             1300, "forfait", "Formats verticaux inclus."),
        ],
        "reviews": [
            "Le teaser résume très bien l’ambiance de la journée.",
            "Les images sont stables et le montage fluide.",
            "Le vidéaste a su se faire oublier pendant la cérémonie.",
            "Les plans drone apportent une belle perspective.",
            "Le son des discours est clair.",
            "Le film final est un peu long, mais très complet.",
        ],
    },
    "voitures-de-mariage": {
        "short": "voitures",
        "user": "usr-demo-voitures",
        "providers": [
            ("Prestige Cortège", "Ben Arous", "Ben Arous", "Grand Tunis",
             "Location de berlines de prestige avec chauffeur pour les mariages du Grand Tunis.",
             "Berline de prestige avec chauffeur",
             "Berline décorée, chauffeur en tenue et trajet aller-retour entre domicile et salle.",
             450, "forfait", "Décoration florale en option."),
            ("Classic Cars Tunis", "Tunis", "Tunis", "Grand Tunis",
             "Voitures de collection et modèles anciens pour un cortège élégant.",
             "Voiture ancienne pour le cortège",
             "Voiture de collection, décoration florale et chauffeur pour la journée.",
             700, "forfait", "Véhicule disponible sur réservation."),
            ("Limousine Sahel", "Sousse", "Sousse", "Sahel",
             "Limousine et cortège de véhicules pour les mariages de Sousse et du Sahel.",
             "Limousine et cortège de 3 véhicules",
             "Limousine pour les mariés et deux voitures pour la famille.",
             1200, "forfait", "Cortège disponible en soirée."),
        ],
        "reviews": [
            "La voiture était impeccable et décorée avec goût.",
            "Le chauffeur est arrivé à l’heure et a été très professionnel.",
            "Le trajet entre la maison et la salle s’est fait sans stress.",
            "Le véhicule correspondait exactement aux photos.",
            "La décoration florale a tenu toute la journée.",
            "Le retour de soirée a été un peu tardif.",
        ],
    },
    "patisseries-gateaux": {
        "short": "patisseries",
        "user": "usr-demo-patisserie",
        "providers": [
            ("Douceurs de Nabeul", "Nabeul", "Nabeul", "Cap Bon",
             "Pâtisserie artisanale spécialisée dans les pièces montées et les douceurs tunisiennes.",
             "Pièce montée et assortiment de pâtisseries",
             "Wedding cake à trois étages et plateau de pâtisseries tunisiennes.",
             650, "forfait", "Commande 2 semaines à l’avance."),
            ("Pâtisserie El Manar", "Sfax", "Sfax", "Centre",
             "Gâteaux de mariage personnalisés et livraison en salle à Sfax.",
             "Gâteau de mariage personnalisé",
             "Gâteau sur mesure, décor floral et livraison en salle.",
             480, "forfait", "Dégustation sur rendez-vous."),
            ("Maison du Sucre", "Tunis", "Tunis", "Grand Tunis",
             "Buffets de douceurs et pièces montées pour les grandes réceptions.",
             "Buffet de douceurs pour 150 invités",
             "Assortiment de mignardises, pièce montée et présentation en buffet.",
             900, "forfait", "Livraison et installation incluses."),
        ],
        "reviews": [
            "La pièce montée était aussi belle que délicieuse.",
            "Les pâtisseries étaient fraîches et bien présentées.",
            "Le gâteau avait exactement le goût demandé.",
            "La livraison en salle s’est faite à l’heure.",
            "Les portions étaient généreuses pour les invités.",
            "Le décor du gâteau était un peu différent de la maquette.",
        ],
    },
    "robes-de-mariee": {
        "short": "robes",
        "user": "usr-demo-robes",
        "providers": [
            ("Atelier Sfax", "Sfax", "Sfax", "Centre",
             "Atelier de robes de mariée sur mesure, avec trois essayages inclus.",
             "Robe de mariée sur mesure",
             "Création sur mesure, trois essayages et retouches incluses.",
             1800, "forfait", "Délai de création de 3 mois."),
            ("Maison Blanche Tunis", "Tunis", "Tunis", "Grand Tunis",
             "Boutique de robes de mariée en location, collections classiques et modernes.",
             "Location de robe de mariée",
             "Robe de collection en location, nettoyage et retouches légères.",
             900, "forfait", "Caution demandée à la réservation."),
            ("Atelier Yasmine", "Sousse", "Sousse", "Sahel",
             "Robes sirène et voiles brodés pour les mariées du Sahel.",
             "Robe sirène et voile brodé",
             "Robe sirène, voile brodé et accessoires pour le jour J.",
             1500, "forfait", "Essayage sur rendez-vous."),
        ],
        "reviews": [
            "La robe était confortable et superbement finie.",
            "Les essayages ont été bien organisés.",
            "Les retouches ont été faites rapidement.",
            "Le tissu tombait parfaitement.",
            "Les conseils de l’atelier nous ont beaucoup aidés.",
            "Le délai de retouche a été un peu juste avant le jour J.",
        ],
    },
    "coiffeurs": {
        "short": "coiffeurs",
        "user": "usr-demo-coiffure",
        "providers": [
            ("Salon Carthage", "Tunis", "Tunis", "Grand Tunis",
             "Salon de coiffure spécialisé dans les chignons de mariée et les coiffures de cérémonie.",
             "Chignon de mariée et essai",
             "Chignon sculpté, essai préalable et fixation longue tenue.",
             280, "forfait", "Essai inclus dans le forfait."),
            ("Coiffure Élégance", "Monastir", "Monastir", "Sahel",
             "Coiffeuse à domicile pour les mariées de Monastir et du Sahel.",
             "Coiffure mariée et accompagnement",
             "Coiffure sur mesure, accessoires et retouches avant la cérémonie.",
             320, "forfait", "Déplacement inclus à Monastir."),
            ("Salon Sfax Beauté", "Sfax", "Sfax", "Centre",
             "Soins capillaires et chignons souples pour les mariées de Sfax.",
             "Chignon souple et soin capillaire",
             "Soin, brushing et chignon souple pour la mariée.",
             240, "forfait", "Forfait valable en salon."),
        ],
        "reviews": [
            "Le chignon a tenu toute la nuit sans bouger.",
            "La coiffeuse a écouté mes envies et proposé de bonnes idées.",
            "L’essai a permis de valider la coiffure sereinement.",
            "Le rendu était élégant et naturel.",
            "Le rendez-vous a commencé à l’heure.",
            "La fixation a demandé quelques retouches en fin de soirée.",
        ],
    },
    "autres-services": {
        "short": "autres",
        "user": "usr-demo-autres",
        "providers": [
            ("Papeterie & Détails", "Médenine", "Médenine", "Djerba",
             "Atelier de papeterie et de calligraphie pour les mariages de Djerba et du Sud.",
             "Faire-part et papeterie de mariage",
             "Faire-part, menus, marque-places et calligraphie personnalisée.",
             350, "forfait", "Maquette offerte avant impression."),
            ("Cérémonie El Henna", "Tunis", "Tunis", "Grand Tunis",
             "Organisation de cérémonies de henné traditionnelles avec décor et animation.",
             "Animation henné et cérémonie traditionnelle",
             "Décor de henné, animation et accompagnement de la cérémonie.",
             500, "forfait", "Décor installé à domicile."),
            ("Atelier Outia", "Nabeul", "Nabeul", "Cap Bon",
             "Plateaux d’outia et cadeaux invités préparés à Nabeul.",
             "Outia et cadeaux invités",
             "Plateaux d’outia, emballages et étiquettes personnalisées.",
             420, "forfait", "Commande minimum de 20 plateaux."),
        ],
        "reviews": [
            "Les faire-part étaient raffinés et bien imprimés.",
            "La calligraphie a donné une vraie personnalité aux menus.",
            "Le décor de henné était traditionnel et soigné.",
            "Les cadeaux invités ont été très appréciés.",
            "La livraison a respecté le délai annoncé.",
            "Quelques étiquettes étaient légèrement différentes en couleur.",
        ],
    },
}

AUTHORS = [
    "Amira", "Yassine", "Salma", "Mehdi", "Ines", "Karim", "Nadia", "Slim",
    "Rania", "Hatem", "Leila", "Anis", "Mariem", "Bilel", "Sirine", "Walid",
    "Ghada", "Fares", "Nour", "Sami", "Hela", "Oussama", "Meriem", "Achref",
]
CITIES = [
    "Tunis", "Ariana", "Ben Arous", "La Manouba", "Nabeul", "Sousse",
    "Monastir", "Sfax", "Bizerte", "Djerba", "Mahdia", "Kairouan",
]
DATES = [
    "2026-01-18", "2026-02-07", "2026-03-22", "2026-04-11",
    "2026-05-16", "2026-06-06", "2026-07-19", "2026-08-23",
    "2026-09-12", "2026-10-03", "2026-10-24", "2026-11-07",
]
RATING_PATTERNS = [(5, 5, 4), (5, 4, 5), (4, 5, 4), (5, 4, 4), (5, 5, 5)]
CREATED = "2026-01-06T09:00:00.000Z"
UPDATED = "2026-01-06T09:00:00.000Z"


def js(value):
    return json.dumps(value, ensure_ascii=False)


def build_provider(category_slug, info, index):
    name, city, governorate, zone, description, service_title, service_desc, price, unit, availability = info
    short = info_short = DATA[category_slug]["short"]
    number = index + 1
    provider_id = f"prov-demo-{short}-{number}"
    cover = f"images/providers/{category_slug}-{number}.jpg"
    gallery = [
        f"images/providers/{category_slug}-{((number - 1 + offset) % 3) + 1}.jpg"
        for offset in range(3)
    ]
    user_id = DATA[category_slug]["user"] if index == 0 else f"usr-demo-{short}-{number}"
    provider = {
        "id": provider_id,
        "userId": user_id,
        "businessName": name,
        "description": description,
        "governorate": governorate,
        "city": city,
        "zone": zone,
        "phone": "",
        "coverImage": cover,
        "gallery": gallery,
        "published": True,
        "demo": True,
        "createdAt": CREATED,
        "updatedAt": UPDATED,
    }

    review_pool = DATA[category_slug]["reviews"]
    ratings = RATING_PATTERNS[(number - 1) % len(RATING_PATTERNS)]
    reviews = []
    for review_index in range(3):
        author = AUTHORS[(index * 3 + review_index + len(category_slug)) % len(AUTHORS)]
        review_city = city if review_index == 0 else CITIES[(index * 4 + review_index) % len(CITIES)]
        date = DATES[(index * 3 + review_index) % len(DATES)]
        first = review_pool[(index * 2 + review_index * 2) % len(review_pool)]
        second = review_pool[(index * 2 + review_index * 2 + 1) % len(review_pool)]
        reviews.append({
            "author": author,
            "city": review_city,
            "date": date,
            "rating": ratings[review_index],
            "text": first + " " + second,
        })

    average = round(sum(ratings) / len(ratings), 1)
    service = {
        "id": f"svc-demo-{short}-{number}",
        "providerId": provider_id,
        "category": category_slug,
        "title": service_title,
        "description": service_desc,
        "governorate": governorate,
        "city": city,
        "zone": zone,
        "price": price,
        "currency": "TND",
        "pricingUnit": unit,
        "availabilityNote": availability,
        "image": cover,
        "rating": average,
        "reviewCount": len(reviews),
        "reviews": reviews,
        "status": "published",
        "demo": True,
        "createdAt": "2026-01-07T09:00:00.000Z",
        "updatedAt": "2026-01-07T09:00:00.000Z",
    }
    return provider, service


providers = []
services = []
for category_slug, info in DATA.items():
    for index, provider_info in enumerate(info["providers"]):
        provider, service = build_provider(category_slug, provider_info, index)
        providers.append(provider)
        services.append(service)

source = Path("data.js").read_text(encoding="utf-8-sig")
prefix = source.split("  var DEMO_PROVIDERS = [", 1)[0]
prefix = prefix.replace(
    "name: \"Salle Exemple — Les Jardins de Carthage\"",
    "name: \"Dar El Firdaws — Salle de réception\"",
).replace(
    "name: \"Atelier Exemple — Célébrations\"",
    "name: \"Atelier Célébrations — Décoration\"",
)

out = [prefix.rstrip(), "", "  var DEMO_PROVIDERS = ["]
for provider_index, provider in enumerate(providers):
    out.append("    {")
    fields = list(provider.items())
    for field_index, (key, value) in enumerate(fields):
        comma = "," if field_index < len(fields) - 1 else ""
        if isinstance(value, list):
            out.append(f"      {key}: {js(value)}{comma}")
        elif isinstance(value, bool):
            out.append(f"      {key}: {str(value).lower()}{comma}")
        elif isinstance(value, (int, float)):
            out.append(f"      {key}: {value}{comma}")
        else:
            out.append(f"      {key}: {js(value)}{comma}")
    out.append("    }" + ("," if provider_index < len(providers) - 1 else ""))
out.append("  ];")
out.append("")
out.append("  var DEMO_SERVICES = [")
for service_index, service in enumerate(services):
    out.append("    {")
    fields = list(service.items())
    for field_index, (key, value) in enumerate(fields):
        comma = "," if field_index < len(fields) - 1 else ""
        if key == "reviews":
            out.append(f"      {key}: [")
            for review_index, review in enumerate(value):
                review_fields = list(review.items())
                out.append("        {")
                for review_field_index, (review_key, review_value) in enumerate(review_fields):
                    review_comma = "," if review_field_index < len(review_fields) - 1 else ""
                    if isinstance(review_value, (int, float)):
                        out.append(f"          {review_key}: {review_value}{review_comma}")
                    else:
                        out.append(f"          {review_key}: {js(review_value)}{review_comma}")
                out.append("        }" + ("," if review_index < len(value) - 1 else ""))
            out.append(f"      ]{comma}")
        elif isinstance(value, bool):
            out.append(f"      {key}: {str(value).lower()}{comma}")
        elif isinstance(value, (int, float)):
            out.append(f"      {key}: {value}{comma}")
        else:
            out.append(f"      {key}: {js(value)}{comma}")
    out.append("    }" + ("," if service_index < len(services) - 1 else ""))
out.append("  ];")
out.append("")
out.append("  function governorateSlug(value) {")
out.append("    return String(value || \"\")")
out.append("      .normalize(\"NFD\")")
out.append("      .replace(/[\\u0300-\\u036f]/g, \"\")")
out.append("      .toLowerCase()")
out.append("      .replace(/[^a-z0-9]+/g, \"-\")")
out.append("      .replace(/^-+|-+$/g, \"\");")
out.append("  }")
out.append("")
out.append("  var categoryBySlug = {};")
out.append("  CATEGORIES.forEach(function (category) {")
out.append("    categoryBySlug[category.slug] = category;")
out.append("  });")
out.append("")
out.append("  var governorateBySlug = {};")
out.append("  GOVERNORATES.forEach(function (governorate) {")
out.append("    governorateBySlug[governorateSlug(governorate)] = governorate;")
out.append("  });")
out.append("")
out.append("  return {")
out.append("    CATEGORIES: CATEGORIES,")
out.append("    CATEGORY_BY_SLUG: categoryBySlug,")
out.append("    GOVERNORATES: GOVERNORATES,")
out.append("    GOVERNORATE_BY_SLUG: governorateBySlug,")
out.append("    governorateSlug: governorateSlug,")
out.append("    PRICING_UNITS: PRICING_UNITS,")
out.append("    ILLUSTRATIONS: ILLUSTRATIONS,")
out.append("    DEMO_PASSWORD: DEMO_PASSWORD,")
out.append("    DEMO_ACCOUNTS: DEMO_ACCOUNTS,")
out.append("    DEMO_USERS: DEMO_USERS,")
out.append("    DEMO_PROVIDERS: DEMO_PROVIDERS,")
out.append("    DEMO_SERVICES: DEMO_SERVICES,")
out.append("    DEMO_SEED_VERSION: \"2026-11-29-v4\"")
out.append("  };")
out.append("})();")
out.append("")

Path("data.js").write_text("\n".join(out), encoding="utf-8")
print(f"providers={len(providers)} services={len(services)} reviews={len(services) * 3}")
print(f"data.js {Path('data.js').stat().st_size // 1024} KB")
