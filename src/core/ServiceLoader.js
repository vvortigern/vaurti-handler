import { glob } from 'glob';
import { pathToFileURL } from 'url';

export async function loadServices(client) {
    const services = await glob('src/services/**/*.js');
    
    for (const file of services) {
        try {
            const module = await import(pathToFileURL(file).href);
            if (typeof module.init === 'function') {
                await module.init(client);
                client.logger.info(`[SERVICE] ${file} démarré.`);
            }
        } catch (err) {
            client.logger.error(`[SERVICE] Erreur sur ${file}: ${err.message}`);
        }
    }
}