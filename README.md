# Book CRUD API - Express.js & MongoDB (Mongoose)

A complete Node.js and Express.js RESTful API solution for managing books, using MongoDB as the database and Mongoose as the Object Data Modeling (ODM) library. This project is structured as a solution for a practical exam.

---

## Project Structure

```text
JS PRACTICAL EXAM/
├── models/
│   └── Book.js        # Mongoose schema and model for Book
├── routes/
│   └── bookRoutes.js  # Book CRUD routes via Express Router
├── .env               # Active environment configuration (contains connection URI)
├── .env.example       # Example template for environment configuration
├── package.json       # Node.js project metadata, scripts, and dependencies
├── README.md          # Project documentation, instructions, and Postman examples
└── server.js          # Express app configuration, database connection, router registration
```

---

## 1. Installation Commands

To set up this project locally, run the following commands in your terminal:

```bash
# 1. Navigate to the project directory (if not already there)
cd "c:\Users\HP\Documents\JS PRACTICAL EXAM"

# 2. Install all required dependencies (express, mongoose, dotenv, and nodemon for dev)
npm install
```

---

## 2. Dependencies

The packages required for this application are listed in `package.json` and will be installed by `npm install`:

* **`express`** - The web framework for building the server and routing.
* **`mongoose`** - The ODM library to interact with MongoDB.
* **`dotenv`** - For loading database URIs and port numbers from environment files.
* **`nodemon`** (Dev Dependency) - Automatically restarts the Node server on file changes.

---

## 3. MongoDB Connection Strings

The database connection URI is managed inside the `.env` file. You can configure it using one of the following formats:

### Local MongoDB Server (Recommended for offline test)
If you are running MongoDB locally on your machine, use:
```env
MONGODB_URI=mongodb://127.0.0.1:27017/bookdb
```

### MongoDB Atlas Cloud Cluster
If you are using a hosted cloud database on MongoDB Atlas, configure it like this:
```env
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.abcde.mongodb.net/bookdb?retryWrites=true&w=majority
```

---

## 4. Running the Application

You can start the Express server in either of two modes:

### Development Mode (with Nodemon auto-restart)
```bash
npm run dev
```

### Production Mode (Standard Node run)
```bash
npm start
```

Once running, the terminal will print:
```text
Server is running on port 3000
Successfully connected to MongoDB database.
```

---

## 5. Postman Test Examples for Every Route

Configure your requests in Postman as follows. Make sure you set the **`Content-Type`** header to **`application/json`** for requests containing JSON bodies.

### A. POST /api/books (Create a Book)
Used to add a new book to the database.

* **Method**: `POST`
* **URL**: `http://localhost:3000/api/books`
* **Headers**: `Content-Type: application/json`
* **Request Body (JSON)**:
  ```json
  {
    "title": "The Hobbit",
    "author": "J.R.R. Tolkien",
    "price": 14.99
  }
  ```
* **Expected Response (201 Created)**:
  ```json
  {
    "_id": "666e85e46820be1e74a885bb",
    "title": "The Hobbit",
    "author": "J.R.R. Tolkien",
    "price": 14.99,
    "createdAt": "2026-06-16T07:44:00.123Z",
    "updatedAt": "2026-06-16T07:44:00.123Z",
    "__v": 0
  }
  ```
* **Validation Error Response Example (400 Bad Request)**:
  *(Sent when required fields are missing or price is negative)*
  ```json
  {
    "error": "Book validation failed: price: Book price is required"
  }
  ```

---

### B. GET /api/books (Get All Books)
Retrieves the list of all books stored in the database.

* **Method**: `GET`
* **URL**: `http://localhost:3000/api/books`
* **Expected Response (200 OK)**:
  ```json
  [
    {
      "_id": "666e85e46820be1e74a885bb",
      "title": "The Hobbit",
      "author": "J.R.R. Tolkien",
      "price": 14.99,
      "createdAt": "2026-06-16T07:44:00.123Z",
      "updatedAt": "2026-06-16T07:44:00.123Z",
      "__v": 0
    }
  ]
  ```

---

### C. GET /api/books/:id (Get Book by ID)
Retrieves details of a single book using its unique database identifier (`_id`).

* **Method**: `GET`
* **URL**: `http://localhost:3000/api/books/666e85e46820be1e74a885bb`
* **Expected Response (200 OK)**:
  ```json
  {
    "_id": "666e85e46820be1e74a885bb",
    "title": "The Hobbit",
    "author": "J.R.R. Tolkien",
    "price": 14.99,
    "createdAt": "2026-06-16T07:44:00.123Z",
    "updatedAt": "2026-06-16T07:44:00.123Z",
    "__v": 0
  }
  ```
* **Expected Response for Non-existent/Invalid ID (404 Not Found)**:
  *Url used: `http://localhost:3000/api/books/666e85e46820be1e74a88500` or invalid id like `123`*
  ```json
  {
    "error": "Book not found"
  }
  ```

---

### D. PUT /api/books/:id (Update a Book)
Updates specific details of a book using its `_id`.

* **Method**: `PUT`
* **URL**: `http://localhost:3000/api/books/666e85e46820be1e74a885bb`
* **Headers**: `Content-Type: application/json`
* **Request Body (JSON)**:
  ```json
  {
    "title": "The Hobbit: Special Edition",
    "author": "J.R.R. Tolkien",
    "price": 19.99
  }
  ```
* **Expected Response (200 OK)**:
  ```json
  {
    "_id": "666e85e46820be1e74a885bb",
    "title": "The Hobbit: Special Edition",
    "author": "J.R.R. Tolkien",
    "price": 19.99,
    "createdAt": "2026-06-16T07:44:00.123Z",
    "updatedAt": "2026-06-16T07:46:15.456Z",
    "__v": 0
  }
  ```
* **Expected Response for Non-existent/Invalid ID (404 Not Found)**:
  ```json
  {
    "error": "Book not found"
  }
  ```

---

### E. DELETE /api/books/:id (Delete a Book)
Deletes a book from the database using its `_id`.

* **Method**: `DELETE`
* **URL**: `http://localhost:3000/api/books/666e85e46820be1e74a885bb`
* **Expected Response (200 OK)**:
  ```json
  {
    "message": "Book deleted successfully",
    "deletedBook": {
      "_id": "666e85e46820be1e74a885bb",
      "title": "The Hobbit: Special Edition",
      "author": "J.R.R. Tolkien",
      "price": 19.99,
      "createdAt": "2026-06-16T07:44:00.123Z",
      "updatedAt": "2026-06-16T07:46:15.456Z",
      "__v": 0
    }
  }
  ```
* **Expected Response for Non-existent/Invalid ID (404 Not Found)**:
  ```json
  {
    "error": "Book not found"
  }
  ```
