const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors'); // 1. Import CORS
const authRoutes = require('./routes/authRoutes');
const protectedRoutes = require('./routes/protectedRoutes');
const { sequelize, connectDB } = require('./config/db');

dotenv.config();
connectDB();
sequelize.sync();

const app = express();

// 2. Enable CORS
// This allows requests from any origin. For production, you can restrict it.
app.use(cors({
    origin: 'http://localhost:3000', // Allow only your frontend
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/data', protectedRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));