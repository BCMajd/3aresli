# 3aresli — site vitrine et démonstration

**3aresli** est une plateforme tunisienne de mise en relation entre les personnes qui organisent leur mariage et les prestataires spécialisés. Ce dépôt contient un site statique en **HTML, CSS et JavaScript natifs**, sans framework ni dépendance npm.

Le site est en français, centré sur la Tunisie, et présente uniquement des **données fictives clairement signalées**. Il ne constitue ni une place de marché réelle, ni un système de réservation confirmée.

## État du projet

| Élément | État |
| --- | --- |
| Site vitrine public | Fonctionnel et **déployé** |
| Comptes client / prestataire | Fonctionnels en local, stockés dans le navigateur |
| Demandes de réservation | Fonctionnelles en local, sans paiement ni confirmation automatique |
| Données | Fictives, recréées à la première visite ou après réinitialisation |
| Vercel | **Déployé** : <https://3aresli.vercel.app/> (déploiement automatique depuis `main`) |
| GitHub Pages | **Déployé** : <https://bcmajd.github.io/3aresli/> |
| Supabase | **Projet créé et configuré** : URL et clé publique renseignées, tables et RLS en place |
| Administration | Page séparée, `mode: "supabase"` : connexion refusée tant qu’aucun utilisateur Supabase n’est ajouté à `admin_users` |
| Contenu du pied de page et contact | Modifiable dans `site-content.js`, avec éditeur dans `admin.html` |

## Lancer le site

Un serveur HTTP local est **nécessaire** pour tester l’inscription et la connexion : l’API Web Crypto (`crypto.subtle`) utilisée pour hacher les mots de passe exige un contexte sécurisé (`http://127.0.0.1` ou `http://localhost`). Ouvrir les fichiers en `file://` permet de consulter les pages, mais pas de créer de compte.

```bash
# Python 3
py -m http.server 8000 --bind 127.0.0.1
```

Puis ouvrir <http://127.0.0.1:8000/>.

Aucune installation, aucun build et aucune variable d’environnement ne sont requis pour le mode local.

## Pages

Le site compte **28 pages HTML**.

### Pages publiques

| Fichier | Contenu |
| --- | --- |
| `index.html` | Accueil : recherche, catégories, fonctionnement, prestataires de démonstration |
| `categories.html` | Les 12 catégories de prestataires |
| `prestataires.html` | Catalogue filtrable des services publiés |
| `prestataire.html` | Fiche d’un prestataire et de ses services (`?id=…`) |
| `a-propos.html` | Mission, valeurs et statut du projet |
| `contact.html` | Formulaire de contact de démonstration, sans envoi réel |

### Pages de catégorie

| Fichier | Catégorie |
| --- | --- |
| `salles-mariage.html` | Salles de mariage |
| `traiteurs.html` | Traiteurs |
| `musique-dj.html` | Musique et DJ |
| `photographes.html` | Photographes |
| `decoration.html` | Décoration |
| `maquillage-beaute.html` | Maquillage et beauté |
| `videastes.html` | Vidéastes |
| `voitures-mariage.html` | Voitures de mariage |
| `patisseries-gateaux.html` | Pâtisseries et gâteaux |
| `robes-mariee.html` | Robes de mariée |
| `coiffeurs.html` | Coiffeurs |
| `autres-services.html` | Autres services |

### Espace client

| Fichier | Contenu |
| --- | --- |
| `inscription.html` | Deux parcours explicites : compte client ou compte prestataire |
| `connexion.html` | Connexion de démonstration |
| `compte.html` | Tableau de bord client : demandes récentes, favoris, profil, réinitialisation |
| `mes-reservations.html` | Suivi des demandes et annulation tant qu’elles sont en attente |
| `demande-reservation.html` | Formulaire de demande pour un service (`?service=…`) |

### Espace prestataire

| Fichier | Contenu |
| --- | --- |
| `espace-prestataire.html` | Tableau de bord : statistiques, profil professionnel, demandes récentes |
| `mes-services.html` | Liste des services, publication, dépublication et suppression |
| `ajouter-service.html` | Création et modification d’un service (`?id=…`) |
| `demandes-recues.html` | Demandes reçues, filtre par statut, acceptation ou refus |

### Administration

| Fichier | Contenu |
| --- | --- |
| `admin.html` | Interface séparée, non indexée et non liée depuis le menu public : connexion Supabase, statistiques, modération et éditeur de contenu |

Sans compte Supabase ajouté à `admin_users`, `admin.html` refuse la connexion et affiche les instructions de mise en service. Aucun compte administrateur de démonstration n’existe.

L’éditeur **« Contenu du site »** de cette page ne demande pas de session : il ne touche à aucune donnée distante. Il enregistre un aperçu du pied de page dans le navigateur et génère un fichier `site-content.js` à publier (voir plus bas).

## Comptes de démonstration

Mot de passe commun : **`Demo1234!`**

| Rôle | Adresse e-mail | Usage |
| --- | --- | --- |
| Client | `client.demo@3aresli.tn` | Envoyer et suivre des demandes, gérer ses favoris |
| Prestataire | `demo.salles@3aresli.tn` | Salle de réception, gestion des services et des demandes |
| Prestataire | `demo.traiteurs@3aresli.tn` | Traiteur, gestion des services et des demandes |
| Prestataire | `demo.studio@3aresli.tn` | Photo, vidéo et DJ, gestion des services et des demandes |
| Prestataire | `demo.celebrations@3aresli.tn` | Plusieurs catégories, gestion des services et des demandes |

Les inscriptions créées pendant les tests sont également locales à ce navigateur. Elles ne sont visibles sur aucun autre appareil.

D’autres comptes prestataires fictifs existent pour les 12 catégories (`demo.traiteurs@3aresli.tn`, `demo.musique@3aresli.tn`, `demo.studio@3aresli.tn`, `demo.beaute@3aresli.tn`, `demo.video@3aresli.tn`, etc.). Ils partagent le même mot de passe et servent à parcourir chaque catégorie.

## Données locales et comportement

Le mode actif est le **stockage local du navigateur** (`localStorage`). Il n’y a ni serveur, ni base distante, ni envoi d’e-mail.

Clés utilisées :

| Clé | Contenu |
| --- | --- |
| `3aresli_demo_users` | Comptes, rôles et empreintes de mots de passe |
| `3aresli_demo_providers` | Profils prestataires |
| `3aresli_demo_services` | Services, publiés ou en brouillon |
| `3aresli_demo_bookings` | Demandes de réservation et réponses |
| `3aresli_demo_favorites` | Favoris des comptes client |
| `3aresli_demo_session` | Session locale en cours |
| `3aresli_demo_seed_version` | Version des données d’exemple |
| `3aresli_demo_flash` | Message temporaire après une action |

Les mots de passe ne sont jamais stockés en clair : une empreinte **PBKDF2-SHA256** avec sel aléatoire et 100 000 itérations est calculée via Web Crypto. Cela protège les données de démonstration, mais **ne remplace pas une authentification de production** : toute personne ayant accès au navigateur ou aux outils de développement peut lire et modifier le stockage local.

### Réinitialiser la démonstration

Utiliser le bouton **« Réinitialiser la démonstration »** sur `compte.html` ou `connexion.html`, puis confirmer. L’opération supprime les comptes, services, favoris et demandes de ce navigateur, puis recrée :

- 13 comptes de démonstration (1 client, 12 prestataires) ;
- 12 prestataires fictifs, un par catégorie ;
- 36 services fictifs, trois par catégorie, avec prix en TND ;
- 108 avis fictifs, trois par service ;
- aucune demande et aucun favori.

Lors d’une mise à jour des données d’exemple (`DEMO_SEED_VERSION` dans `data.js`), les anciennes fiches de démonstration sont remplacées automatiquement, mais **les comptes et les demandes créés par l’utilisateur sont conservés**.

## Contenu modifiable (pied de page et contact)

Les textes du pied de page et les coordonnées publiques ne sont pas figés dans le HTML. Ils viennent de **`site-content.js`** :

| Clé | Usage |
| --- | --- |
| `footerIntro` | Phrase de présentation dans le pied de page |
| `footerTagline` | Accroche sous la présentation |
| `contactEmail` | Adresse e-mail publique (`mailto:` inclus) |
| `contactCity` | Ville et pays affichés dans la colonne Contact |
| `footerBottom` | Ligne tout en bas du pied de page |
| `contactPhone` | Téléphone public (facultatif) |
| `contactAddress` | Adresse postale (facultatif) |

Deux façons de les modifier :

1. **Directement** dans `site-content.js`, puis commit et push.
2. **Depuis `admin.html`**, panneau « Contenu du site » : remplir les champs, **Enregistrer l’aperçu** (visible immédiatement dans ce navigateur via `localStorage`), puis **Télécharger site-content.js**. Remplacer le fichier du projet, pousser sur GitHub : Vercel redéploie.

L’aperçu local est stocké sous la clé `3aresli.siteContent` ; le bouton **Réinitialiser** l’efface et revient aux valeurs publiées. `site-content.js` ne contient aucun secret et ne donne aucun droit d’administration.

## Ce qui fonctionne réellement

- Navigation complète, menu mobile, lien d’évitement et fermeture du menu avec `Échap`.
- Recherche depuis l’accueil via les paramètres d’URL.
- Catalogue filtrable par catégorie, gouvernorat, ville, budget et texte.
- Inscription client ou prestataire, avec acceptation obligatoire des conditions de démonstration.
- Connexion, déconnexion et contrôle de rôle sur les pages privées.
- Création, modification, publication, dépublication et suppression logique d’un service.
- Demande de réservation avec référence, statut initial **En attente**, puis **Acceptée**, **Refusée** ou **Annulée**.
- Acceptation ou refus par le prestataire propriétaire, avec réponse facultative.
- Annulation par le client uniquement tant que la demande est en attente.
- Favoris client et compteurs du tableau de bord.
- Réinitialisation complète des données de démonstration.
- Notes et avis de démonstration affichés sur les cartes et les fiches prestataire, avec mention explicite.
- Éditeur de contenu du site dans `admin.html` (aperçu local + export de `site-content.js`).

## Ce qui reste simulé ou absent

- Les 12 prestataires, les 36 services, les prix, les disponibilités, les avis et les illustrations sont **fictifs**. Aucune salle, aucun traiteur et aucun professionnel réel n’est représenté.
- Chaque carte de service conserve la mention **« Exemple de démonstration »** ; les avis sont annoncés comme fictifs.
- Aucune réservation n’est confirmée automatiquement : le prestataire doit répondre.
- Aucun paiement, panier, acompte ou paiement par carte n’est proposé.
- Aucun e-mail n’est envoyé : le formulaire de contact et les notifications restent des démonstrations.
- Aucun calendrier de disponibilité réelle n’est calculé.
- Aucun téléversement d’image : les services utilisent les SVG locaux.
- Les données ne sont pas synchronisées entre navigateurs ni entre appareils.
- Aucun compte administrateur ne peut être créé depuis l’interface publique.
- Aucune statistique, aucune coordonnée et aucun réseau social réels ne sont publiés ; les coordonnées de démonstration se modifient dans `site-content.js`.

## Supabase et Vercel

La préparation Supabase et Vercel est documentée dans **`SUPABASE_VERCEL_GUIDE.md`**. Elle comprend :

- `3aresli-config.js` : configuration publique avec l’URL du projet et la clé `publishable` ; `mode` vaut `"supabase"` ;
- `supabase-client.js` : client Auth/PostgREST/RPC sans dépendance ;
- `supabase-3aresli.js` : adaptateur asynchrone des comptes, du catalogue, des services, des favoris, des réservations et de l’administration ;
- `supabase-setup.sql` : profils, prestataires, services, favoris, référentiels, RLS et garde-fous ;
- `supabase-bookings.sql` : demandes, historique, RPC et contraintes d’unicité ;
- `supabase-admin.sql` : table `admin_users` séparée, lectures élargies, modération journalisée ;
- `admin.html` et `admin.js` : interface d’administration non indexée, avec éditeur de contenu ;
- `site-content.js` : textes du pied de page et coordonnées publiques ;
- `vercel.json` et `.gitignore`.

**État réel :** le projet Supabase existe, les tables et les politiques RLS sont créées, et le site est déployé sur Vercel et GitHub Pages. `mode` vaut `"supabase"`, donc `admin.html` exige une connexion Supabase : elle refusera la connexion tant qu’un utilisateur Supabase n’est pas ajouté à `admin_users`. En revanche, `app.js` utilise toujours `store.js` et `localStorage` pour les pages publiques, les comptes, les services et les demandes. L’adaptation asynchrone des pages publiques reste à faire.

La clé publique `anon` / `publishable` peut être exposée dans le navigateur, mais sa sécurité dépend entièrement des politiques RLS. La clé `service_role` ne doit **jamais** être placée dans le site ni dans un fichier versionné.

## Déploiement gratuit avec GitHub Pages

Aucun domaine payant n’est nécessaire pour un projet scolaire. Deux options gratuites existent :

- **Vercel Hobby** : adresse `https://nom-du-projet.vercel.app`, sans achat de domaine. L’écran « Add Domain » est facultatif.
- **GitHub Pages** : adresse `https://nom-utilisateur.github.io/nom-du-depot/`, également gratuite et en HTTPS.

GitHub Pages suffit pour ce site statique. Il ne gère pas les en-têtes de `vercel.json`, mais ce fichier n’est pas nécessaire au fonctionnement.

1. Créer un dépôt GitHub **public** (GitHub Pages gratuit publie depuis les dépôts publics).
2. Pousser le contenu du dossier à la racine du dépôt, avec `index.html` à la racine.
3. Dans GitHub : **Settings → Pages → Build and deployment**.
4. Source : **Deploy from a branch** ; branche : `main` ; dossier : `/ (root)`.
5. Enregistrer, puis attendre une à deux minutes.
6. Ouvrir `https://nom-utilisateur.github.io/nom-du-depot/`.

Le fichier `.nojekyll` fourni évite le traitement Jekyll et garantit que tous les fichiers sont servis tels quels. Les liens du site sont relatifs : le sous-dossier `/nom-du-depot/` fonctionne sans modification.

### Configurer Supabase pour GitHub Pages

Avec l’adresse `https://nom-utilisateur.github.io/3aresli/` :

- `siteUrl` dans `3aresli-config.js` : `https://nom-utilisateur.github.io/3aresli` (sans slash final) ;
- Supabase Auth → **Site URL** : `https://nom-utilisateur.github.io/3aresli/` ;
- Supabase Auth → **Redirect URLs** : ajouter `https://nom-utilisateur.github.io/3aresli/**` et `http://127.0.0.1:8000/**`.

L’administration reste accessible à `https://nom-utilisateur.github.io/3aresli/admin.html`. Elle n’est pas indexée et n’est liée depuis aucune page publique, mais sa protection réelle reste Supabase Auth et les politiques RLS.

> `robots.txt` utilise des chemins absolus depuis la racine du domaine. Sur un site de projet GitHub Pages, `/admin.html` ne correspond pas à `/3aresli/admin.html`. La balise `noindex` de `admin.html` reste donc la protection d’indexation à privilégier. Pour un domaine personnalisé ou un dépôt `nom-utilisateur.github.io`, les chemins de `robots.txt` s’appliquent normalement.

## Structure

```text
3aresli 2.0/
├── *.html                     # 28 pages (publiques, comptes, prestataire, admin)
├── style.css                  # design system et composants responsifs
├── script.js                  # navigation, menu mobile, interactions communes
├── site-content.js            # textes du pied de page et coordonnées publiques
├── data.js                    # catégories, gouvernorats, 12 prestataires et 36 services d’exemple
├── store.js                   # stockage local, hachage PBKDF2, comptes, services, demandes
├── app.js                     # rendus dynamiques, catalogue, notes, tableaux de bord
├── 3aresli-config.js          # configuration publique Supabase (vide par défaut)
├── supabase-client.js         # client Supabase sans dépendance
├── supabase-3aresli.js        # adaptateur de données Supabase (non branché)
├── supabase-setup.sql
├── supabase-bookings.sql
├── supabase-admin.sql
├── admin.html
├── admin.js
├── SUPABASE_VERCEL_GUIDE.md
├── vercel.json
├── .gitignore
├── robots.txt
├── README.md
└── images/                    # logo, favicon, illustrations SVG locales
```

## Accessibilité et qualité

- `lang="fr"`, un seul `h1` par page, titres hiérarchisés.
- Lien d’évitement, focus visible, navigation clavier et fermeture du menu avec `Échap`.
- Libellés de formulaires visibles, messages d’état en `aria-live`.
- Images décoratives ou informatives avec alternative textuelle.
- Contrastes vérifiés, y compris le petit texte doré (`#77581E`) sur fond clair.
- Mise en page responsive sans débordement horizontal.
- Prise en charge de `prefers-reduced-motion`.
- Aucune dépendance JavaScript externe.

## Vérifications réalisées

| Contrôle | Résultat |
| --- | --- |
| Validation HTML des 28 pages avec `validator.nu` / W3C Nu | **0 erreur**. Deux notes informatives seulement, sur l’attribut `inputmode` de deux champs numériques. |
| Lighthouse sur `index.html`, `prestataires.html`, `inscription.html`, `admin.html` | **100** en accessibilité, bonnes pratiques et SEO |
| Vérification des liens, ancres, images, scripts et identifiants | 28 pages, 899 références locales, aucun lien cassé |
| Débordement horizontal à 390 px et 768 px | Aucun débordement sur les pages publiques, client, prestataire et administration |
| Catalogue et catégories | 12 catégories rendues, 3 services par catégorie, 36 services sur `prestataires.html`, images et notes chargées |
| Fiches prestataire | Note agrégée (`4,6 · 9 avis`) et 6 avis affichés avec mention « avis fictifs » |
| Éditeur de contenu | Aperçu enregistré dans `localStorage`, appliqué au pied de page, puis réinitialisé |
| Parcours navigateur | Inscription client et prestataire, connexion, déconnexion, garde-fous de rôle, demande, acceptation, refus, annulation, favoris, CRUD de service, réinitialisation |
| Navigation mobile | Ouverture, fermeture, `Échap`, focus et lien d’évitement vérifiés |
| Console navigateur | Aucune erreur JavaScript sur 15 pages clés (accueil, catégories, catalogue, fiche, comptes, contact, tableaux de bord, admin) |

Ces contrôles ont été effectués sur le serveur local `http://127.0.0.1:8000`. Ils ne constituent pas un audit de sécurité d’une application en production.

## Limites connues

- Le stockage local est propre à chaque navigateur et peut être effacé par l’utilisateur.
- L’authentification locale est une démonstration, pas une sécurité réelle.
- Le site est statique : aucun formulaire ne transmet de données à un serveur.
- La bascule Supabase complète reste à réaliser et à tester avec de vrais rôles.
- Une mise en production exigerait aussi une politique de confidentialité, une procédure de suppression de compte et une validation juridique adaptée à la Tunisie.
