// api/messages.js — Point d'entrée principal du bot Teams
// Toutes les données restent dans Teams, rien n'est stocké ou transmis à l'extérieur.

const { BotFrameworkAdapter } = require("botbuilder");
const { AdsIntelligenceBot } = require("../lib/bot");

// Adaptateur Bot Framework — authentifie chaque requête Teams
const adapter = new BotFrameworkAdapter({
  appId: process.env.BOT_APP_ID,
  appPassword: process.env.BOT_APP_PASSWORD,
});

// Gestion des erreurs — aucune donnée sensible loggée
adapter.onTurnError = async (context, error) => {
  console.error("[BotError]", error.message); // message uniquement, pas de contenu utilisateur
  await context.sendActivity("Une erreur est survenue. Veuillez réessayer.");
};

const bot = new AdsIntelligenceBot();

// Vercel serverless function
module.exports = async (req, res) => {
  if (req.method !== "POST") {
    res.status(405).send("Method Not Allowed");
    return;
  }

  await adapter.processActivity(req, res, async (context) => {
    await bot.run(context);
  });
};
