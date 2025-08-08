const dotenv = require('dotenv');
dotenv.config({ path: './backend/.env' });

const express = require('express');
const connectDB = require('./backend/config/db');
const cors = require('cors');

const authRoutes = require('./backend/routes/auth');
const transactionRoutes = require('./backend/routes/transactions');
const budgetRoutes = require('./backend/routes/budget');
const accountRoutes = require('./backend/routes/accounts.js');

const app = express();

// Connect to database
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/transactions', transactionRoutes);
app.use('/api/budget', budgetRoutes);
app.use('/api/accounts', accountRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));