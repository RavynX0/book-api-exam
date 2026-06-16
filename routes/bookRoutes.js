const express = require('express');
const mongoose = require('mongoose');
const Book = require('../models/Book');

// Initialize the Express Router
const router = express.Router();

// ----------------------------------------------------
// ROUTES
// ----------------------------------------------------

/**
 * @route   POST /api/books
 * @desc    Create/Add a new book to the database
 * @access  Public
 */
router.post('/', async (req, res) => {
  try {
    const { title, author, price } = req.body;

    // Create a new instance of the Book model
    const newBook = new Book({
      title,
      author,
      price
    });

    // Save the book document to the database
    const savedBook = await newBook.save();

    // Respond with 201 Created and the saved book document
    res.status(201).json(savedBook);
  } catch (error) {
    // Check if the error is a schema validation error (e.g. missing required field)
    if (error.name === 'ValidationError') {
      return res.status(400).json({ error: error.message });
    }
    // General server error
    res.status(500).json({ error: 'Server error: Could not add the book.' });
  }
});

/**
 * @route   GET /api/books
 * @desc    Get all books from the database
 * @access  Public
 */
router.get('/', async (req, res) => {
  try {
    // Find all books in the database
    const books = await Book.find();
    
    // Respond with 200 OK and the array of books
    res.status(200).json(books);
  } catch (error) {
    res.status(500).json({ error: 'Server error: Could not retrieve books.' });
  }
});

/**
 * @route   GET /api/books/:id
 * @desc    Get a single book by its MongoDB _id
 * @access  Public
 */
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    // Validate the MongoDB ObjectId format to prevent cast errors
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(404).json({ error: 'Book not found' });
    }

    // Query database for book by ID
    const book = await Book.findById(id);

    // If the book does not exist, return a 404 response
    if (!book) {
      return res.status(404).json({ error: 'Book not found' });
    }

    // Respond with 200 OK and the book document
    res.status(200).json(book);
  } catch (error) {
    res.status(500).json({ error: 'Server error: Could not retrieve the book.' });
  }
});

/**
 * @route   PUT /api/books/:id
 * @desc    Update a book's details by its MongoDB _id
 * @access  Public
 */
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { title, author, price } = req.body;

    // Validate the MongoDB ObjectId format
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(404).json({ error: 'Book not found' });
    }

    // Update book in database.
    // 'new: true' returns the updated document.
    // 'runValidators: true' runs Schema validations during updates.
    const updatedBook = await Book.findByIdAndUpdate(
      id,
      { title, author, price },
      { new: true, runValidators: true }
    );

    // If the book was not found in the database
    if (!updatedBook) {
      return res.status(404).json({ error: 'Book not found' });
    }

    // Respond with 200 OK and the updated book document
    res.status(200).json(updatedBook);
  } catch (error) {
    // Catch schema validation errors during updates (e.g. empty fields or invalid values)
    if (error.name === 'ValidationError') {
      return res.status(400).json({ error: error.message });
    }
    res.status(500).json({ error: 'Server error: Could not update the book.' });
  }
});

/**
 * @route   DELETE /api/books/:id
 * @desc    Remove a book from the database by its MongoDB _id
 * @access  Public
 */
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    // Validate the MongoDB ObjectId format
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(404).json({ error: 'Book not found' });
    }

    // Find and delete the book document
    const deletedBook = await Book.findByIdAndDelete(id);

    // If the book was not found in the database
    if (!deletedBook) {
      return res.status(404).json({ error: 'Book not found' });
    }

    // Respond with 200 OK and a success message
    res.status(200).json({
      message: 'Book deleted successfully',
      deletedBook
    });
  } catch (error) {
    res.status(500).json({ error: 'Server error: Could not delete the book.' });
  }
});

// Export the router
module.exports = router;
