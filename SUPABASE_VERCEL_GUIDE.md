# 3aresli — guide Supabase et Vercel

## Statut actuel (vérifié)

Le site est **déployé**. La préparation Supabase est **partiellement activée**.

- Projet Supabase créé : `laycynphhpndqprvdyqs` (région `eu-west-1`).
- URL du projet et clé publique `publishable` renseignées dans `3aresli-config.js`.
- Tables créées et RLS actives : `categories`, `services`, `bookings`, `admin_users`. L’accès anonyme à `bookings` et `admin_users` renvoie bien `401`.
- URL d’authentification configurées : Site URL `https://3aresli.vercel.app/`, redirections Vercel, GitHub Pages et `127.0.0.1:8000`.
- Déploiements : <https://3aresli.vercel.app/> et <https://bcmajd.github.io/3aresli/>.
- **Non fait :** aucun utilisateur Supabase, aucune entrée dans `admin_users`, donc l’administration refuse toute connexion. `mode` vaut `"supabase"` dans le fichier local.
- **Non fait :** `app.js` n’utilise pas encore Supabase. Les pages publiques, comptes, services, favoris et demandes restent dans `localStorage`.
- **Fait :** éditeur « Contenu du site » dans `admin.html` (hors session Supabase) et fichier `site-content.js` pour le pied de page et les coordonnées.

La bascule complète demandera encore d’adapter les écrans à des appels asynchrones. Les fichiers `supabase-client.js` et `supabase-3aresli.js` fournissent la couche technique, mais `app.js` n’est pas encore branché dessus. Ne passez pas `mode` à `"supabase"` en croyant que tout le site va automatiquement changer de base.

## Raccourci : où copier chaque valeur

| Valeur récupérée | Où la trouver | Où la coller |
| --- | --- | --- |
| **Project URL** (`https://xxxx.supabase.co`) | Supabase → Project Settings → API | `supabaseUrl` dans `3aresli-config.js` |
| **Clé anon / publishable** (`sb_publishable_…` ou `eyJ…`) | Supabase → Project Settings → API | `supabaseAnonKey` dans `3aresli-config.js` |
| **Clé service_role** | Supabase → Project Settings → API | **Nulle part dans le site.** Jamais dans un fichier versionné, jamais dans le navigateur. |
| **Mot de passe de la base** | Choisi à la création du projet | Uniquement dans votre gestionnaire de mots de passe. Ne le mettez pas dans le code. |
| **URL Vercel** (`https://….vercel.app`) | Vercel → Project → Domains | `siteUrl` dans `3aresli-config.js`, et **Site URL** dans Supabase Auth |
| **URL locale** (`http://127.0.0.1:8000`) | Votre serveur local | **Redirect URLs** dans Supabase Auth, et `siteUrl` pour les tests locaux |
| **URL du dépôt GitHub** | GitHub → Code | Import du projet dans Vercel, et `git remote add origin …` |
| **E-mail administrateur** | Votre choix | Requête SQL `insert into public.admin_users …` |

### Séquence minimale

1. Créer le projet Supabase et noter le mot de passe de base de données.
2. Exécuter **dans cet ordre** `supabase-setup.sql`, `supabase-bookings.sql`, `supabase-admin.sql`.
3. Créer le compte administrateur dans **Supabase → Authentication → Users → Add user** (confirmation automatique), puis l’ajouter à `admin_users` avec la requête SQL du § 3. **Le formulaire `inscription.html` reste local et ne crée pas encore d’utilisateur Supabase.**
4. Copier **Project URL** et **anon key** dans `3aresli-config.js`.
5. Mettre `mode: "supabase"` et `siteUrl: "http://127.0.0.1:8000"` pour tester `admin.html`.
6. Vérifier que `admin.html` affiche le tableau de bord et refuse un compte non administrateur.
7. Pousser le dossier sur GitHub, puis importer le dépôt dans Vercel.
8. Renseigner l’URL Vercel dans `siteUrl`, dans **Site URL** et dans **Redirect URLs**.
9. Redéployer, puis tester en navigation privée.
10. Ne jamais ajouter la clé `service_role` au dépôt.

> **Important :** `mode: "supabase"` active l’administration distante. Les pages publiques, les comptes, les services et les demandes continuent d’utiliser `localStorage` tant que `app.js` n’a pas été migré vers les appels asynchrones.

## Fichiers fournis

| Fichier | Rôle |
| --- | --- |
| `3aresli-config.js` | Configuration publique : mode, URL Supabase, clé anon/publishable. Aucun secret. |
| `supabase-client.js` | Client minimal sans dépendance : Auth, PostgREST, RPC, session. |
| `supabase-3aresli.js` | Adaptateur métier asynchrone : comptes, catalogue, services, favoris, réservations, administration. |
| `supabase-setup.sql` | Profils, prestataires, services, favoris, référentiels, RLS et garde-fous de rôle. |
| `supabase-bookings.sql` | Demandes, historique, RPC de création/réponse/annulation, index d’unicité. |
| `supabase-admin.sql` | Table administrateur séparée, lectures élargies, RPC de modération, journal d’audit. |
| `admin.html` | Interface d’administration non indexée, sans lien public, avec éditeur de contenu. |
| `admin.js` | Connexion, tableau de bord, modération journalisée et export de `site-content.js`. |
| `site-content.js` | Textes du pied de page et coordonnées publiques, modifiables sans toucher au HTML. |
| `vercel.json` | Configuration statique Vercel et en-têtes de sécurité. |

## 1. Créer le projet Supabase

1. Se connecter à <https://supabase.com> et créer un projet.
2. Choisir une région proche de la Tunisie (par exemple Europe de l’Ouest) et un mot de passe de base de données fort, conservé dans un gestionnaire de secrets.
3. Attendre la fin du provisionnement.
4. Dans **Project Settings → API**, relever :
   - l’URL du projet, de la forme `https://xxxxxxxx.supabase.co` ;
   - la clé publique **anon** ou **publishable**.
5. Ne jamais copier la clé **service_role** dans le site, dans `3aresli-config.js`, dans un fichier versionné ou dans une variable préfixée `NEXT_PUBLIC_`.

## 2. Configurer l’authentification

Dans **Authentication → Providers → Email** :

- activer l’inscription par e-mail ;
- décider si la confirmation d’e-mail est obligatoire (recommandé en production) ;
- garder un mot de passe minimal d’au moins 8 caractères ;
- désactiver les inscriptions anonymes.

Dans **Authentication → URL Configuration** :

- **Site URL** : l’URL de production, par exemple `https://3aresli.vercel.app` ;
- **Redirect URLs** : ajouter l’URL de production et, pour les tests, `http://127.0.0.1:8000/**` et `http://localhost:8000/**`.

Le module `supabase-3aresli.js` crée un profil `client` ou `prestataire` à partir des métadonnées d’inscription. Le rôle est validé par le trigger `handle_new_user` : toute valeur autre que `prestataire` devient `client`. Un utilisateur ne peut pas modifier son rôle ensuite.

## 3. Exécuter les scripts SQL

Dans **SQL Editor**, exécuter les fichiers **dans cet ordre** :

1. `supabase-setup.sql`
2. `supabase-bookings.sql`
3. `supabase-admin.sql`

Chaque script ouvre une transaction et la valide à la fin. En cas d’erreur, rien n’est partiellement appliqué.

### Ce que font les scripts

- créent les types `user_role`, `service_status`, `booking_status` ;
- créent les 12 catégories et les 24 gouvernorats ;
- créent `profiles`, `providers`, `services`, `favorites`, `bookings`, `booking_events`, `admin_users`, `admin_audit_log` ;
- activent RLS sur toutes les tables sensibles ;
- interdisent au client de modifier son rôle, le propriétaire d’un prestataire ou le prestataire d’un service ;
- révoquent les insertions et mises à jour directes sur `bookings` ;
- imposent une seule demande en attente par client/service/date et une seule demande acceptée par service/date ;
- conservent les instantanés de titre, prix, catégorie et prestataire dans la demande ;
- journalisent chaque changement de statut dans `booking_events` ;
- séparent l’administration dans `admin_users`, sans formulaire d’auto-promotion.

### Créer le premier administrateur

Aucun administrateur de démonstration n’est créé. **Le formulaire `inscription.html` n’est pas encore relié à Supabase** : créez le compte dans **Authentication → Users → Add user** (avec confirmation automatique), puis exécuter dans **SQL Editor** :

```sql
insert into public.admin_users (user_id, note, created_by)
select id, 'Administrateur principal', id
from auth.users
where email = 'adresse-admin@exemple.tn'
on conflict (user_id) do nothing;
```

Vérifier ensuite :

```sql
select u.email, a.created_at
from public.admin_users a
join auth.users u on u.id = a.user_id;
```

Ne créez pas de page ou de bouton « devenir administrateur ». L’ajout doit rester une opération SQL réservée au propriétaire du projet.

## 4. Renseigner la configuration

Ouvrir `3aresli-config.js` et compléter :

```js
window.THREE_ARESLI_CONFIG = {
  mode: "supabase",
  supabaseUrl: "https://votre-projet.supabase.co",
  supabaseAnonKey: "votre-cle-anon-publique",
  siteUrl: "https://votre-domaine.tn"
};
```

La clé anon est publique par nature. Sa sécurité repose entièrement sur RLS. Si RLS est mal configurée, la clé anon suffit à exposer les données : ne déployez pas avant d’avoir testé les accès.

`3aresli-config.js` peut être versionné avec des valeurs vides. Pour des valeurs locales, utilisez plutôt un fichier non versionné et documenté dans `.gitignore`, ou des variables d’environnement au moment du build. Ne commitez jamais de clé `service_role`.

## 4 bis. Modifier le pied de page et les coordonnées

Les textes publics réutilisés sur toutes les pages sont centralisés dans **`site-content.js`** (`footerIntro`, `footerTagline`, `contactEmail`, `contactCity`, `footerBottom`, `contactPhone`, `contactAddress`).

Deux méthodes :

1. **Édition directe** de `site-content.js`, puis commit et push.
2. **Depuis `admin.html`** → panneau « Contenu du site » : saisir les valeurs, cliquer sur **Enregistrer l’aperçu** pour vérifier dans le navigateur (`localStorage`, clé `3aresli.siteContent`), puis **Télécharger site-content.js**, remplacer le fichier du projet et pousser sur GitHub.

L’éditeur est volontairement placé hors de la session Supabase : il ne lit ni n’écrit aucune table et ne donne aucun privilège. Le site en ligne ne change qu’après le remplacement du fichier et le redéploiement.

## 5. Tester la sécurité avant la bascule

### Matrice minimale

| Test | Résultat attendu |
| --- | --- |
| Visiteur non connecté : `select * from services` | Seulement les services `published`, non supprimés, dont le prestataire est publié. |
| Visiteur non connecté : insertion dans `bookings` | Refus (privilège révoqué + RLS). |
| Client A : lecture des demandes de client B | Aucune ligne. |
| Prestataire A : lecture des demandes de prestataire B | Aucune ligne. |
| Prestataire : `update profiles set role='prestataire'` | Refus (colonne non accordée + trigger). |
| Prestataire : acceptation d’une demande d’un autre prestataire | Exception `42501`. |
| Client : annulation d’une demande acceptée | Exception `22023`. |
| Deux acceptations simultanées pour le même service et la même date | La seconde échoue (`23505`). |
| Compte non administrateur : `admin_dashboard()` | Exception `42501`. |
| Administrateur : `admin_dashboard()` | Agrégats et dernières lignes. |
| Suppression d’un service utilisé par une demande | Refus par la clé étrangère ; utiliser la suppression logique (`deleted_at`). |

### Vérifications SQL utiles

```sql
-- Les politiques RLS sont-elles actives ?
select tablename, rowsecurity
from pg_tables
where schemaname = 'public'
order by tablename;

-- Lister les politiques
select tablename, policyname, cmd, roles
from pg_policies
where schemaname = 'public'
order by tablename, policyname;

-- Vérifier les privilèges de bookings
select grantee, privilege_type
from information_schema.role_table_grants
where table_schema = 'public' and table_name = 'bookings';
```

Pour tester avec un vrai JWT, le plus simple est d’utiliser l’application ou un client Supabase authentifié, pas l’éditeur SQL (qui s’exécute souvent avec un rôle propriétaire et contourne RLS).

### Tests fonctionnels à refaire après branchement

1. Inscription client, confirmation d’e-mail si activée, connexion.
2. Inscription prestataire, création automatique du profil prestataire, publication d’un service.
3. Demande client sur un service publié : statut `pending`, référence `3A-AAAA-NNNN`.
4. Acceptation ou refus par le prestataire propriétaire.
5. Annulation par le client tant que la demande est en attente.
6. Refus d’une deuxième acceptation sur le même service et la même date.
7. Lecture croisée impossible entre clients et entre prestataires.
8. `admin.html` : refus pour un compte non administrateur, succès pour un administrateur, action journalisée.

## 6. Déployer sur Vercel

Le site est statique : aucun framework, aucune commande de build, aucune dépendance npm.

1. Pousser le dossier dans un dépôt GitHub privé ou public.
2. Dans Vercel : **Add New → Project → Import Git Repository**.
3. Framework Preset : **Other**.
4. Build Command : laisser vide.
5. Output Directory : `.`.
6. Install Command : laisser vide.
7. Déployer.
8. Ajouter le domaine de production dans **Settings → Domains**.
9. Mettre à jour `siteUrl` dans `3aresli-config.js` et les **Redirect URLs** Supabase.
10. Redéployer après toute modification de configuration.

`vercel.json` active les URL sans `.html`, supprime le slash final et ajoute :

- `X-Content-Type-Options: nosniff` ;
- `Referrer-Policy: strict-origin-when-cross-origin` ;
- `X-Frame-Options: DENY` ;
- une politique de permissions restrictive ;
- un cache long pour les illustrations SVG.

Les liens internes en `.html` continuent de fonctionner : Vercel les redirige vers les URL propres. Les URL `Robots` et `noindex` ne remplacent pas une authentification.

## 7. Vérifications après déploiement

- Ouvrir le site en HTTPS et vérifier qu’aucune requête mixte n’apparaît.
- Vérifier que `admin.html` n’est lié depuis aucune navigation publique.
- Vérifier que `admin.html` refuse la connexion tant qu’aucun utilisateur n’est présent dans `admin_users`.
- Tester la connexion, la déconnexion et l’expiration de session.
- Tester les deux rôles avec des comptes distincts.
- Vérifier les en-têtes avec `curl -I https://votre-domaine/`.
- Contrôler les journaux Supabase (**Logs → API / Auth**) et rechercher les erreurs 401/403.
- Sauvegarder la base avant toute opération de modération manuelle.

## 8. Ce qui n’est pas encore fait

- Branchement asynchrone de `app.js` sur `supabase-3aresli.js`.
- Migration des données de démonstration vers de vrais comptes.
- Envoi d’e-mails transactionnels (confirmation, nouvelle demande, décision).
- Téléversement d’images : les services utilisent encore les SVG locaux.
- Calendrier de disponibilité : aucune disponibilité réelle n’est calculée.
- Paiement en ligne, panier, acompte ou réservation instantanée : hors périmètre.
- Modération des demandes depuis l’administration : volontairement absente ; les RPC de réservation restent la seule voie.
- Suppression de compte : les demandes et l’historique doivent être conservés ou anonymisés selon une procédure à définir.
- Conformité RGPD/loi tunisienne : à valider avec un conseil compétent avant collecte de données réelles.

## 9. Dépannage

| Symptôme | Cause probable | Solution |
| --- | --- | --- |
| `not_configured` | URL ou clé vide | Compléter `3aresli-config.js`. |
| `401` après connexion | Session expirée ou clé incorrecte | Se reconnecter, vérifier la clé anon. |
| `403` sur l’administration | Compte absent de `admin_users` | Ajouter l’administrateur via SQL. |
| `new row violates row-level security policy` | RLS ou rôle incorrect | Vérifier le profil, le propriétaire et la politique. |
| `duplicate key ... bookings_one_accepted...` | Deux acceptations concurrentes | Rafraîchir et choisir une autre demande. |
| `permission denied for table bookings` | Insertion directe tentée | Utiliser `request_booking` / `respond_booking` / `cancel_booking`. |
| Les pages publiques ne changent pas | `app.js` utilise encore le stockage local | La bascule complète reste à faire. |

## 10. Retour arrière

Pour revenir à la démonstration locale :

1. remettre `mode: "local"` et vider `supabaseUrl` / `supabaseAnonKey` ;
2. redéployer ;
3. vérifier que `admin.html` affiche de nouveau l’écran de configuration ;
4. conserver les données Supabase tant que la migration n’est pas décidée.

Le mode local ne synchronise rien entre appareils et ne remplace pas une authentification de production.
