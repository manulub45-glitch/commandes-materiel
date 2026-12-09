// Paramètres de connexion à Supabase (Project Settings > API dans Supabase).
// La clé « anon public » est faite pour être publique : la sécurité est assurée
// par les règles d'accès créées par supabase_setup.sql (connexion obligatoire).
window.APP_CONFIG = {
  url: "COLLER_ICI_L_URL_DU_PROJET",       // ex. https://abcdefghijkl.supabase.co
  anonKey: "COLLER_ICI_LA_CLE_ANON_PUBLIC"  // longue clé qui commence par eyJ…
};
