// book-utils.js
function hasBook(books, title) {
  return books.includes(title);
}

function countBooks(books) {
  return books.length;
}

module.exports = { hasBook, countBooks };

// book-utils.js
exports.hasBook = (books, title) => books.includes(title);
exports.countBooks = (books) => books.length;