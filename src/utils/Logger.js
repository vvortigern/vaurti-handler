import winston from 'winston';
import chalk from 'chalk';

const customFormat = winston.format.printf(({ level, message, timestamp }) => {
    let colorizedLevel;
    switch (level) {
        case 'info': colorizedLevel = chalk.blue('INFO'); break;
        case 'error': colorizedLevel = chalk.red('ERROR'); break;
        case 'warn': colorizedLevel = chalk.yellow('WARN'); break;
        default: colorizedLevel = level.toUpperCase();
    }
    return `${chalk.gray(`[${timestamp}]`)} ${colorizedLevel}: ${message}`;
});

export const logger = winston.createLogger({
    level: 'info',
    format: winston.format.combine(
        winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
        customFormat
    ),
    transports: [
        new winston.transports.Console(),
        new winston.transports.File({ filename: 'logs/error.log', level: 'error' }),
        new winston.transports.File({ filename: 'logs/combined.log' }),
    ],
});