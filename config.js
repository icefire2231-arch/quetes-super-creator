/* ============================================================
   CONFIGURATION DU SUIVI AUTOMATIQUE (YouTube et Twitch)
   Ce fichier se modifie une seule fois. Il n'est jamais écrasé
   quand tu mets à jour index.html.
   ------------------------------------------------------------
   YT_API_KEY      : clé API YouTube Data v3 (Google Cloud)
   TWITCH_CLIENT_ID: "Client ID" de ton application Twitch
   FIREBASE_PROJECT_ID / FIREBASE_API_KEY : sauvegarde en ligne des
     joueurs (Firebase, Firestore). Laisse "" pour la désactiver.
   Laisse "" tant que tu n'as pas la clé : le site marche quand
   même, avec saisie à la main.
   ============================================================ */
window.QSC_CONFIG = {
  YT_API_KEY: "AIzaSyCvmY4OjqP_e5l1OKNCcTqqr5wCScRcJLU",
  TWITCH_CLIENT_ID: "c5utznmq5a52pznxioab1y3p599cdv",
  FIREBASE_PROJECT_ID: "creator-tasks-4c931",   // ex. "quetes-sc-12345"
  FIREBASE_API_KEY: "AIzaSyAuVR5Q5rr1ijNNxPzxo09EWomDFrcMbdI",      // "Clé API Web" des paramètres du projet Firebase
  YT_REFRESH_MIN: 60,     // vérification YouTube toutes les 60 min quand le site est ouvert
  YT_DAILY_BUDGET: 1500   // plafond d'appels YouTube par jour et par appareil
};
