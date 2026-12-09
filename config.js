// Paramètres de connexion à Supabase (Project Settings > API dans Supabase).
// La clé « anon public » est faite pour être publique : la sécurité est assurée
// par les règles d'accès créées par supabase_setup.sql (connexion obligatoire).
window.APP_CONFIG = {
  url: "https://vosrnizocjtrtcyyvcao.supabase.co/rest/v1/",       // ex. https://abcdefghijkl.supabase.co
  anonKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZvc3JuaXpvY2p0cnRjeXl2Y2FvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY4Mjg3NDcsImV4cCI6MjExMjQwNDc0N30.IKpsnXYhzgX4O-S-mbOoiqFjLPo4bVKtJOk6QxR0eVo"  // longue clé qui commence par eyJ…
};
