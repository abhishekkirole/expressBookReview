const axios = require('axios');

async function getAllBooks() {
  const res = await axios.get('http://localhost:3000/books');
  console.log(res.data);
}

getAllBooks();
axios.get('http://localhost:3000/books/isbn/1')
  .then(res => console.log(res.data))
  .catch(err => console.log(err));

axios.get('http://localhost:3000/books/author/Author A')
  .then(res => console.log(res.data));

axios.get('http://localhost:3000/books/title/Book One')
  .then(res => console.log(res.data));