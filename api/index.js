// Configuration & Environment
import dotenv from 'dotenv';
dotenv.config();

// Framework & Security Imports
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import hpp from 'hpp';
import rateLimit from 'express-rate-limit';

// Project Imports
import router from './_src/route/api.js';
import dbConnect from './_src/utility/dbConnect.js';

// App Initialization
const express_app = express();
const port_number = process.env.PORT || 5000;

// Security Middleware
express_app.set('trust proxy', 1);
express_app.use(helmet());
express_app.use(cors());
express_app.use(hpp());

// Request Parsing
express_app.use(express.json({ limit: "20MB" }));
express_app.use(express.urlencoded({ extended: true }));

// Rate Limiting
const rate_limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 3000 });
express_app.use(rate_limiter);

// Database Connection
await dbConnect();

// API Routes
express_app.use("/api", router);

// Start Server
express_app.listen(port_number, () => {
    console.log(`Server is running on http://localhost:${port_number}`);
});

export default express_app;