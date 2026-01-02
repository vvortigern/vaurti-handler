# 🤝 Contribuer à Vaurti-Handler

Merci de l'intérêt que vous portez à **Vaurti-Handler** ! Nous apprécions énormément les contributions de la communauté pour faire de ce handler le plus performant possible.

---

## 📜 Code de Conduite

En participant à ce projet, vous vous engagez à maintenir un environnement respectueux, professionnel et accueillant pour tous.

---

## 🛠️ Comment contribuer ?

### 1. Rapporter un Bug
Si vous trouvez un bug, veuillez ouvrir une **Issue** en précisant :
* Votre version de Node.js.
* Les étapes pour reproduire le bug.
* Les logs d'erreur complets fournis par le logger NEOS.

### 2. Proposer une Fonctionnalité
Les suggestions sont les bienvenues ! Ouvrez une issue pour discuter de l'idée avant de commencer le développement afin de s'assurer qu'elle correspond à la vision du projet.

### 3. Soumettre une Pull Request (PR)
1. **Fork** le projet.
2. Créez une branche pour votre fonctionnalité (`git checkout -b feature/AmazingFeature`).
3. Assurez-vous que votre code respecte les standards **ESM**.
4. Testez vos modifications.
5. Commitez vos changements avec un message clair (`git commit -m 'Add some AmazingFeature'`).
6. **Push** sur la branche (`git push origin feature/AmazingFeature`).
7. Ouvrez une **Pull Request**.

---

## 🎨 Standards de Code

Pour garder le projet propre et maintenable, nous suivons ces règles :
* **Modules** : Utilisez exclusivement les imports/exports ESM (pas de `require`).
* **Validation** : Les nouveaux schémas de données doivent être validés via `Zod` (voir `src/utils/ValidationSchema.js`).
* **Logs** : Utilisez le logger interne du client (`client.logger`) plutôt que `console.log`.
* **Asynchronisme** : Privilégiez `async/await` sur les promesses `.then()`.

---

## 🏗️ Tester vos changements

Avant de soumettre une PR, lancez le bot en mode développement et testez :
```bash
node src/index.js
```