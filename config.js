/* ============================================================
   CONFIGURATION DU SUIVI AUTOMATIQUE (YouTube et Twitch)
   Ce fichier se modifie une seule fois. Il n'est jamais écrasé
   quand tu mets à jour index.html.
   ------------------------------------------------------------
   YT_API_KEY      : clé API YouTube Data v3 (Google Cloud)
   TWITCH_CLIENT_ID: "Client ID" de ton application Twitch
   Laisse "" tant que tu n'as pas la clé : le site marche quand
   même, avec saisie à la main.
   ============================================================ */
window.QSC_CONFIG = {
  YT_API_KEY: "AIzaSyCvmY4OjqP_e5l1OKNCcTqqr5wCScRcJLU",
  TWITCH_CLIENT_ID: "c5utznmq5a52pznxioab1y3p599cdv",
  YT_REFRESH_MIN: 60,     // vérification YouTube toutes les 60 min quand le site est ouvert
  YT_DAILY_BUDGET: 1500   // plafond d'appels YouTube par jour et par appareil
};
