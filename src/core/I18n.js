import fs from 'fs';
import path from 'path';

export class I18n {
    constructor() {
        this.locales = new Map();
        this.defaultLocale = 'en';
    }

    async loadLocales() {
        const localesPath = path.resolve('src/locales');
        if (!fs.existsSync(localesPath)) fs.mkdirSync(localesPath, { recursive: true });

        const files = fs.readdirSync(localesPath).filter(f => f.endsWith('.json'));

        for (const file of files) {
            try {
                const content = fs.readFileSync(path.join(localesPath, file), 'utf-8').trim();

                if (!content) continue;

                const lang = file.split('.')[0];
                this.locales.set(lang, JSON.parse(content));
            } catch (err) {
                console.error(`[I18N] Erreur de lecture sur le fichier ${file}: ${err.message}`);
            }
        }
    }

    translate(key, lang = this.defaultLocale, placeholders = {}) {
        const translations = this.locales.get(lang) || this.locales.get(this.defaultLocale);

        let text = key.split('.').reduce((obj, i) => obj?.[i], translations) || key;

        if (typeof text !== 'string') text = key;

        for (const [pKey, pValue] of Object.entries(placeholders)) {
            text = text.replace(new RegExp(`{${pKey}}`, 'g'), pValue);
        }
        return text;
    }
}