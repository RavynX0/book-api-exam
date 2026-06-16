const mongoose = require('mongoose');

/**
 * Mongoose Schema for the Book collection.
 * Includes validations for required fields and trim operations.
 */
const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Book title is required'],
    trim: true
  },
  author: {
    type: String,
    required: [true, 'Book author is required'],
    trim: true
  },
  price: {
    type: Number,
    required: [true, 'Book price is required'],
    min: [0, 'Book price cannot be negative']
  }
}, {
  // Automatically adds createdAt and updatedAt timestamps to documents
  timestamps: true
});

// Create the Book model from the schema
const Book = mongoose.model('Book', bookSchema);

// Export the Book model for use in other parts of the application
module.exports = Book;
