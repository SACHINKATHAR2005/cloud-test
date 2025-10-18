import dotenv from 'dotenv';
dotenv.config();

import express from "express";
import { connectDB } from './db/db';
connectDB();
import cookieParser from 'cookie-parser';
import userRoutes from './route/user.route';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import logger from './utils/logger'; // 📚 Winston Logger

const app = express();

// 🕵️ MORGAN - The Detective (Logs every request)
// 'dev' = colorful logs for development
// Custom stream to also log to Winston
const morganStream = {
    write: (message: string) => {
        logger.http(message.trim()); // Send to Winston too!
    }
};

app.use(morgan('dev', { stream: morganStream }));

// 🚪 RATE LIMITER - The Doorman (Stops spam)
// This is for ALL routes (general protection)
const generalLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // Max 100 requests per 15 minutes per IP
    message: '⏰ Too many requests! Please try again after 15 minutes.',
    standardHeaders: true, // Return rate limit info in headers
    legacyHeaders: false,
});

// 🔐 STRICT LIMITER - For login/register (Extra Protection)
const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 5, // Only 5 attempts per 15 minutes
    message: '🚫 Too many login attempts! Please try again after 15 minutes.',
    standardHeaders: true,
    legacyHeaders: false,
});

// Apply middleware
app.use(express.json())
app.use(cookieParser())
app.use(helmet());
app.use(generalLimiter); // Apply general rate limit to all routes
app.use("/user", userRoutes);
const port = process.env.PORT || 5000;


app.listen(port,()=>{
    logger.info(`🚀 Server is running on port ${port}`); // Winston logs this!
    console.log(`server is running on port ${port}`)
})