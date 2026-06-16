require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

// Connect to MongoDB Database
const mongoURI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/fast-e-contract';
mongoose.connect(mongoURI)
  .then(() => console.log('✅ Successfully connected to MongoDB'))
  .catch((err) => console.error('❌ Database connection error:', err));

// Simple test route to ensure server is running
app.get('/', (req, res) => {
  res.send('Electronic contract system server is active!');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
});