const message = "สวัสดีชาวโลก!";
const bookTitle = "Clean Code";

console.log(message + bookTitle); // สวัสดีชาวโลก!Clean Code
console.log(message + " " + bookTitle); // สวัสดีชาวโลก! Clean Code

console.log(message, bookTitle); // สวัสดีชาวโลก! Clean Code

console.log(`message bookTitle`); // message bookTitle
console.log(`${message} bookTitle`); // สวัสดีชาวโลก! bookTitle
console.log(`${message} ${bookTitle}`); // สวัสดีชาวโลก! Clean Code