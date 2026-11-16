/* ==========================================================================
   3aresli — configuration publique
   --------------------------------------------------------------------------
   Ce fichier ne contient AUCUN secret. La clé « anon » / « publishable » de
   Supabase est destinée au navigateur : elle ne donne accès qu’à ce que les
   politiques RLS autorisent. La clé « service_role » ne doit JAMAIS être
   placée ici ni dans un fichier versionné.

   Par défaut, le site fonctionne en mode local (localStorage). Pour activer
   Supabase, renseignez l’URL du projet et la clé publique, puis passez
   `mode` à "supabase". Consultez SUPABASE_VERCEL_GUIDE.md avant toute
   activation : les pages actuelles utilisent encore le magasin local.
   ========================================================================== */

window.THREE_ARESLI_CONFIG = {
  /* "local" : démonstration dans le navigateur (valeur par défaut).
     "supabase" : préparation de la bascule vers la base distante. */
  mode: "supabase",

  /* Exemple : https://abcdefghijklmno.supabase.co (sans slash final). */
  supabaseUrl: "https://laycynphhpndqprvdyqs.supabase.co",

  /* Clé publique « anon » ou « publishable ». Jamais la clé service_role. */
  supabaseAnonKey: "sb_publishable_mb1aBSx7q856JGAMO3WJbw_Ryl1FFMh",

  /* URL publique du site, utilisée pour les redirections d’authentification.
     Laissez vide pour utiliser l’origine courante. */
  siteUrl: "https://3aresli.vercel.app"
};
