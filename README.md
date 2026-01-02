# 🌌 Vaurti-Handler (V2)

[![Discord.js](https://img.shields.io/badge/discord.js-v14.14-blue.svg?style=for-the-badge&logo=discord)](https://discord.js.org)
[![Node.js](https://img.shields.io/badge/Node.js-v18+-green.svg?style=for-the-badge&logo=node.js)](https://nodejs.org)
[![Architecture](https://img.shields.io/badge/Architecture-Modular-orange.svg?style=for-the-badge)](https://github.com/vvortigern)

**Vaurti-Handler** est le framework Discord.js le plus puissant et le plus modulaire du marché. Conçu pour la performance brute, il intègre nativement des fonctionnalités de niveau entreprise pour les développeurs qui ne veulent faire aucun compromis.



## 🚀 Pourquoi "Monstrueux" ?

* **⚡ ESM Native :** Utilise les modules ECMAScript pour une vitesse de chargement et d'exécution maximale.
* **🛡️ Validation Zod :** Chaque commande, événement ou composant est validé par schéma avant le chargement. Zéro crash au démarrage.
* **🧩 Middleware System :** Un système de filtrage d'interactions (Permissions, Cooldowns, Maintenance) ultra-flexible.
* **📊 Dashboard Console :** Un affichage ASCII pro pour monitorer le statut du bot en un coup d'œil.
* **🛰️ Sharding Ready :** Prêt pour des milliers de serveurs avec son `ShardingManager` intelligent.
* **🌍 i18n Natif :** Système d'internationalisation intégré pour des bots multilingues sans effort.
* **🚨 Auto-Reporting :** Système de logs via Webhook pour recevoir les erreurs en temps réel sur Discord.

## 📁 Structure du Projet

```text
src/
├── core/               # Le moteur (Loader, Client, Middleware)
├── commands/           # Tes Slash Commands (subfolders supportés)
├── events/             # Tes Event Handlers
├── interactions/       # Buttons, Modals, Select Menus
├── locales/            # Fichiers de traduction JSON
├── services/           # Micro-services externes (API, DB, etc.)
├── utils/              # Loggers, Validators, Helpers
├── index.js            # Point d'entrée du Shard
└── manager.js          # Sharding Manager (Le cerveau)

```

## 🛠️ Installation

1. Clone le dépôt :

```bash
git clone [https://github.com/votre-repo/vaurti-handler.git](https://github.com/votre-repo/vaurti-handler.git)
cd vaurti-handler

```

2. Installe les dépendances :

```bash
npm install

```

3. Configure ton `.env` :

```env
TOKEN=TON_BOT_TOKEN
DEV_ID=TON_ID_DISCORD
ERROR_LOGS_WEBHOOK=URL_DU_WEBHOOK

```

4. Lance la bête :

```bash
# Pour le développement (avec nodemon)
npm run dev

# Pour la production (avec Sharding)
npm start

```

## 📝 Exemple de Commande "Vaurti"

```javascript
import { SlashCommandBuilder } from 'discord.js';

export default {
    cooldown: 5,
    developerOnly: false,
    category: 'Admin',
    data: new SlashCommandBuilder()
        .setName('ping')
        .setDescription('Réponse instantanée'),

    async run(client, interaction) {
        await interaction.reply(client.t('PING_MSG', interaction.locale));
    }
};

```

## 🤝 Contribution

Les contributions pour rendre ce monstre encore plus puissant sont les bienvenues. N'hésite pas à ouvrir une Issue ou une Pull Request.

---

⭐ **Créé par [Vortigern](https://github.com/vvortigern)**