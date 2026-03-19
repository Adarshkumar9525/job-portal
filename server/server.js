import './config/instrument.js';
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import * as Sentry from '@sentry/node'; //Sentry
import {clerkWebhook} from "./controllers/webhooks.js";

// config dotenv
dotenv.config();

// initialize express
const app = express();

//connect to database
await connectDB();

// middleware
app.use(express.json());
app.use(cors());

// routes
app.get('/', (req, res) => res.send('app working'));
app.get('/debug-sentry', function mainHandler(req, res) {
    throw new Error('My first Sentry error!');
});
app.post("/webhooks",clerkWebhook); 

// port
const PORT = process.env.PORT || 5000;

Sentry.setupExpressErrorHandler(app); //Sentry error handler

app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));