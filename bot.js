// lib/bot.js — Logique principale du bot Ads Intelligence
// Principe de sécurité : aucune donnée utilisateur n'est stockée ou loggée.

const { TeamsActivityHandler, CardFactory, TurnContext } = require("botbuilder");

class AdsIntelligenceBot extends TeamsActivityHandler {
  constructor() {
    super();

    // ── Message reçu ──────────────────────────────────────────────
    this.onMessage(async (context, next) => {
      const text = context.activity.text?.trim().toLowerCase() ?? "";

      if (text.includes("help") || text === "") {
        await this.sendHelpCard(context);
      } else if (text.includes("insights")) {
        await this.sendInsightsCard(context);
      } else if (text.includes("rapport")) {
        await this.sendRapportCard(context);
      } else if (text.includes("alertes")) {
        await this.sendAlertesCard(context);
      } else {
        await context.sendActivity(
          "Commande non reconnue. Tapez **help** pour voir les commandes disponibles."
        );
      }

      await next();
    });

    // ── Membre ajouté (message de bienvenue) ──────────────────────
    this.onMembersAdded(async (context, next) => {
      for (const member of context.activity.membersAdded) {
        if (member.id !== context.activity.recipient.id) {
          await this.sendWelcomeCard(context);
        }
      }
      await next();
    });
  }

  // ── Carte de bienvenue ────────────────────────────────────────────
  async sendWelcomeCard(context) {
    const card = CardFactory.adaptiveCard({
      type: "AdaptiveCard",
      version: "1.4",
      body: [
        {
          type: "TextBlock",
          text: "👋 Bienvenue sur Ads Intelligence",
          size: "Large",
          weight: "Bolder",
          color: "Accent",
        },
        {
          type: "TextBlock",
          text: "Votre agent interne pour centraliser et analyser les performances publicitaires cross-plateforme.",
          wrap: true,
        },
        {
          type: "TextBlock",
          text: "🔒 Toutes les données restent dans votre environnement Teams sécurisé.",
          wrap: true,
          color: "Good",
          size: "Small",
        },
      ],
      actions: [
        { type: "Action.Submit", title: "📊 Voir les insights", data: { command: "insights" } },
        { type: "Action.Submit", title: "📋 Générer un rapport", data: { command: "rapport" } },
        { type: "Action.Submit", title: "🔔 Voir les alertes", data: { command: "alertes" } },
        { type: "Action.Submit", title: "❓ Aide", data: { command: "help" } },
      ],
    });
    await context.sendActivity({ attachments: [card] });
  }

  // ── Carte Help ────────────────────────────────────────────────────
  async sendHelpCard(context) {
    const card = CardFactory.adaptiveCard({
      type: "AdaptiveCard",
      version: "1.4",
      body: [
        {
          type: "TextBlock",
          text: "📖 Commandes disponibles",
          size: "Large",
          weight: "Bolder",
        },
        {
          type: "FactSet",
          facts: [
            { title: "help", value: "Afficher cette aide" },
            { title: "insights", value: "Analyse cross-platform DSP/BM" },
            { title: "rapport", value: "Rapport de performance campagne" },
            { title: "alertes", value: "Anomalies et alertes détectées" },
          ],
        },
        {
          type: "TextBlock",
          text: "📡 Plateformes connectées (à venir) : Meta Ads · Google DV360 · The Trade Desk · Amazon DSP · Xandr · TikTok Business",
          wrap: true,
          size: "Small",
          color: "Accent",
        },
      ],
    });
    await context.sendActivity({ attachments: [card] });
  }

  // ── Carte Insights (placeholder — sera connectée aux DSP) ─────────
  async sendInsightsCard(context) {
    const card = CardFactory.adaptiveCard({
      type: "AdaptiveCard",
      version: "1.4",
      body: [
        {
          type: "TextBlock",
          text: "📊 Insights Cross-Platform",
          size: "Large",
          weight: "Bolder",
          color: "Accent",
        },
        {
          type: "TextBlock",
          text: "⏳ Connexion aux DSP/BM en cours de configuration...",
          wrap: true,
        },
        {
          type: "TextBlock",
          text: "Les plateformes suivantes seront disponibles :",
          wrap: true,
          weight: "Bolder",
        },
        {
          type: "FactSet",
          facts: [
            { title: "Meta Ads (BM)", value: "🔧 À configurer" },
            { title: "Google DV360", value: "🔧 À configurer" },
            { title: "The Trade Desk", value: "🔧 À configurer" },
            { title: "Amazon DSP", value: "🔧 À configurer" },
            { title: "Xandr / Microsoft", value: "🔧 À configurer" },
            { title: "TikTok Business", value: "🔧 À configurer" },
          ],
        },
      ],
    });
    await context.sendActivity({ attachments: [card] });
  }

  // ── Carte Rapport (placeholder) ───────────────────────────────────
  async sendRapportCard(context) {
    const card = CardFactory.adaptiveCard({
      type: "AdaptiveCard",
      version: "1.4",
      body: [
        {
          type: "TextBlock",
          text: "📋 Rapport de Performance",
          size: "Large",
          weight: "Bolder",
          color: "Accent",
        },
        {
          type: "TextBlock",
          text: "La génération de rapports sera disponible une fois les connexions DSP/BM configurées.",
          wrap: true,
        },
        {
          type: "TextBlock",
          text: "🔒 Les rapports sont générés à la volée et ne sont jamais stockés hors de Teams.",
          wrap: true,
          color: "Good",
          size: "Small",
        },
      ],
    });
    await context.sendActivity({ attachments: [card] });
  }

  // ── Carte Alertes (placeholder) ───────────────────────────────────
  async sendAlertesCard(context) {
    const card = CardFactory.adaptiveCard({
      type: "AdaptiveCard",
      version: "1.4",
      body: [
        {
          type: "TextBlock",
          text: "🔔 Alertes & Anomalies",
          size: "Large",
          weight: "Bolder",
          color: "Accent",
        },
        {
          type: "TextBlock",
          text: "Aucune alerte active pour le moment.",
          wrap: true,
        },
        {
          type: "TextBlock",
          text: "Les alertes seront déclenchées automatiquement en cas d'anomalie détectée sur vos campagnes (CPC anormal, budget dépassé, CTR en chute).",
          wrap: true,
          size: "Small",
        },
      ],
    });
    await context.sendActivity({ attachments: [card] });
  }
}

module.exports = { AdsIntelligenceBot };
