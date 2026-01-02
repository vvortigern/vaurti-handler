import chalk from 'chalk';
import { table } from 'table';

export function displaySystemStatus(client) {
    const data = [
        [chalk.cyan('Système'), chalk.cyan('Statut/Détails')],
        ['Nom du Bot', chalk.white(client.user?.tag || 'Inconnu')],
        ['Commandes', chalk.magenta(`${client.commands?.size || 0} chargées`)],
        ['Événements', chalk.magenta(`${client.events?.size || 0} enregistrés`)],
        ['Composants', chalk.magenta(`${(client.buttons?.size || 0) + (client.selectMenus?.size || 0) + (client.modals?.size || 0)} actifs`)],
        ['Latence API', client.ws.ping > 150 ? chalk.red(`${client.ws.ping}ms`) : chalk.green(`${client.ws.ping}ms`)]
    ];

    console.log(chalk.bold.underline('\n--- RAPPORT DE DÉMARRAGE VAURTI ---'));
    console.log(table(data));
}