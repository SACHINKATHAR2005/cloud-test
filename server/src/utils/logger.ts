import winston from 'winston';
import path from 'path';

// 📚 WINSTON - The Smart Logger
// Creates log files to track everything

const logger = winston.createLogger({
    level: 'info', // Log levels: error, warn, info, http, debug
    format: winston.format.combine(
        winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
        winston.format.errors({ stack: true }),
        winston.format.splat(),
        winston.format.json()
    ),
    defaultMeta: { service: 'book-api' },
    transports: [
        // 🔴 ERROR LOG - Only errors
        new winston.transports.File({ 
            filename: path.join(__dirname, '../../logs/error.log'), 
            level: 'error' 
        }),
        // 📝 COMBINED LOG - Everything
        new winston.transports.File({ 
            filename: path.join(__dirname, '../../logs/combined.log') 
        }),
    ],
});

// 🖥️ Also print to console in development
if (process.env.NODE_ENV !== 'production') {
    logger.add(new winston.transports.Console({
        format: winston.format.combine(
            winston.format.colorize(),
            winston.format.simple()
        ),
    }));
}

export default logger;
