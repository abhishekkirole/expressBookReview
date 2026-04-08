const express = require('express');
const bodyParser = require('body-parser');
const app = express();

app.use(bodyParser.json());

const PORT = 3000;

// Sample Data
let books = {
  "1": { title: "Book One", author: "Author A", reviews: {} },
  "2": { title: "Book Two", author: "Author B", reviews: {} }
};

let users = [];

// Task 1: Get all books
app.get('/books', (req, res) => {
  res.json(books);
});

// Task 2: Get book by ISBN
app.get('/books/isbn/:isbn', (req, res) => {
  const book = books[req.params.isbn];
  res.json(book || { message: "Book not found" });
});

// Task 3: Get books by Author
app.get('/books/author/:author', (req, res) => {
  const result = Object.values(books).filter(
    book => book.author === req.params.author
  );
  res.json(result);
});

// Task 4: Get books by Title
app.get('/books/title/:title', (req, res) => {
  const result = Object.values(books).filter(
    book => book.title === req.params.title
  );
  res.json(result);
});

// Task 5: Get book review
app.get('/books/review/:isbn', (req, res) => {
  res.json(books[req.params.isbn]?.reviews || {});
});

// Task 6: Register user
app.post('/register', (req, res) => {
  const { username, password } = req.body;
  users.push({ username, password });
  res.json({ message: "User registered" });
});

// Task 7: Login user
app.post('/login', (req, res) => {
  const { username, password } = req.body;
  const user = users.find(
    u => u.username === username && u.password === password
  );
  res.json(user ? { message: "Login successful" } : { message: "Invalid credentials" });
});

// Task 8: Add/Modify review
app.put('/books/review/:isbn', (req, res) => {
  const { username, review } = req.body;
  books[req.params.isbn].reviews[username] = review;
  res.json({ message: "Review added/updated" });
});

// Task 9: Delete review
app.delete('/books/review/:isbn/:username', (req, res) => {
  delete books[req.params.isbn].reviews[req.params.username];
  res.json({ message: "Review deleted" });
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));