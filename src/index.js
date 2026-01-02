import 'dotenv/config';
import { VaurtiClient } from './core/ExtendedClient.js';
import { logger } from './utils/Logger.js';

process.on('unhandledRejection', (reason, promise) => {
    logger.error(`[ANTI-CRASH] Rejet non géré : ${reason.stack || reason}`);
});

process.on('uncaughtException', (err, origin) => {
    logger.error(`[ANTI-CRASH] Exception non capturée : ${err.stack}`);
});

const client = new VaurtiClient();

client.init();