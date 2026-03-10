# Agent 79 — Ads Intelligence Bot

Bot Teams interne pour centraliser les insights DSP/BM de l'agence.

## 🔒 Sécurité
- Aucune donnée client n'est stockée hors de Teams
- Toutes les clés API sont dans les variables d'environnement Vercel (jamais dans le code)
- Authentification Bot Framework sur chaque requête

## 📁 Structure
```
api/
  messages.js     → Point d'entrée Vercel (endpoint /api/messages)
lib/
  bot.js          → Logique du bot et commandes Teams
vercel.json       → Configuration Vercel
.env.example      → Template des variables d'environnement (ne pas committer .env)
```

## 🚀 Déploiement
1. Ajouter les variables d'environnement dans Vercel → Settings → Environment Variables
2. Push sur `main` → Vercel déploie automatiquement

## ⚙️ Variables d'environnement requises
| Variable | Description |
|---|---|
| BOT_APP_ID | Microsoft App ID (Azure Bot) |
| BOT_APP_PASSWORD | Client Secret (Azure Bot) |

## 📡 Plateformes DSP/BM (Phase 2)
- Meta Ads (BM)
- Google DV360
- The Trade Desk
- Amazon DSP
- Xandr / Microsoft
- TikTok Business
