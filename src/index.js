require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');
const pullRoutes = require('./routes/pullRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Koneksi Database
connectDB();

// Middleware
app.use(express.json());

// Routes
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to Gacha Pull & Pity Tracker API' });
});
app.use('/api/pulls', pullRoutes);

// Jalankan Server
app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});