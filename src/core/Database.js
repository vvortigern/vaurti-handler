import { logger } from '../utils/Logger.js';
import chalk from 'chalk';

export class Database {
    constructor() {
        this.connected = false;
    }

    async connect() {
        try {
            logger.info("Connexion à la base de données...");
            
            this.connected = true;
            logger.info(chalk.green("Base de données connectée avec succès !"));
        } catch (error) {
            logger.error(`Échec de la connexion BDD : ${error.message}`);
        }
    }
}