import { ShardingManager } from 'discord.js';
import 'dotenv/config';
import chalk from 'chalk';
import { logger } from './utils/Logger.js';

const manager = new ShardingManager('./src/index.js', {
    token: process.env.TOKEN,
    totalShards: 'auto', 
    respawn: true, 
});

manager.on('shardCreate', shard => {
    logger.info(chalk.magenta(`[SHARD-MANAGER] Lancement du Shard #${shard.id}`));
    
    shard.on('ready', () => {
        logger.info(chalk.green(`[SHARD #${shard.id}] est prêt et opérationnel.`));
    });
    
    shard.on('disconnect', () => {
        logger.warn(chalk.yellow(`[SHARD #${shard.id}] s'est déconnecté...`));
    });
    
    shard.on('reconnecting', () => {
        logger.info(chalk.blue(`[SHARD #${shard.id}] tente une reconnexion...`));
    });
});

manager.spawn().catch(err => {
    logger.error(chalk.red(`[SHARD-MANAGER] Erreur fatale lors du spawn : ${err.stack}`));
});