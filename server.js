// Load environment variables from the .env file
require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const bookRoutes = require('./routes/bookRoutes');

// Initialize the Express application
const app = express();

// Middleware to parse incoming JSON payloads in request bodies
app.use(express.json());

// Configuration constants
const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/bookdb';

// Connect to MongoDB database via Mongoose
mongoose.connect(MONGODB_URI)
  .then(() => {
    console.log('Successfully connected to MongoDB database.');
  })
  .catch((error) => {
    console.error('Error connecting to MongoDB:', error.message);
  });

// ----------------------------------------------------
// API ROUTES
// ----------------------------------------------------

// Register the Book Router under /api/books path
app.use('/api/books', bookRoutes);

// Fallback Middleware: Handle 404 errors for unrecognized endpoints
app.use((req, res) => {
  res.status(404).json({ error: 'API Route not found' });
});

// Start the Express server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
