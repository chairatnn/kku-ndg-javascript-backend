const bookDetails = {
  title: "Clean Code",
  author: "Robert C. Martin",
  pages: 464,
  isAvailable: true,
};

console.log(bookDetails.title); // "Clean Code"
console.log(bookDetails.author); // "Robert C. Martin"

const book1 = { title: "Clean Code", author: "Robert C. Martin" };
const book2 = { title: "The Pragmatic Programmer", author: "Andy Hunt" };
const book3 = { title: "Eloquent JavaScript", author: "Marijn Haverbeke" };

const totalBook = [book1, book2, book3];

console.log(totalBook);
