const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');

const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const noteRoutes = require('./routes/noteRoutes');


dotenv.config();
connectDB();

const app = express();

app.use(cors({
    // Allow requests from your frontend during development
    origin: true,
    credentials: true, // if you're using cookies or authorization headers
}));
app.use(express.json());
app.use('/api/auth', authRoutes);
app.use('/api/notes', noteRoutes);
// Mount Stripe payment routes (exposes /create-payment-intent)
const stripeRoutes = require('./stripe');
app.use('/', stripeRoutes);


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));