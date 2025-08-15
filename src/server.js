// this is the main server file for our backend application

import express from 'express';
import dotenv from 'dotenv';
import { sql } from './config/db.js';
import rateLimiter from './middleware/rateLimiter.js';
import transactionsRoute from './routes/transactionsRoute.js';
import { initDB } from './config/db.js';
import job from './config/cron.js';

dotenv.config();

const app = express();

if (process.env.NODE_ENV === "production") job.start();

// Middleware - for authentication checks, logging, etc.
app.use(express.json());
app.use(rateLimiter)

// app.get('/', (req, res) => {
//     res.send('server is running...');
// });

// middleware example 
// app.use((req, res, next) => {
//     console.log('Hey we got a request!',req.method);
//     next();
// })



app.use("/api/transactions", transactionsRoute);
const PORT = process.env.PORT || 5001;

app.get("/api/health",(req,res) => {
    res.status(200).json({status:"ok"})
})

// our custom middleware to log the request method

console.log('process.env.PORT:', process.env.PORT);

initDB().then(() => {
    app.listen(PORT, () => {
        console.log('Server is running on port 5001');
    });
});