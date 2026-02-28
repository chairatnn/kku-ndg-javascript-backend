const books = [
  "Clean Code",
  "Designing Data-Intensive Applications",
  "Node.js in Action",
];

// สมมติเราอยากได้ Array ใหม่ที่เป็นชื่อหนังสือพร้อมคำว่า "ยอดเยี่ยม!" ต่อท้าย
const awesomeBooks = books.map((book) => {
  return book + " ยอดเยี่ยม!";
});

console.log(awesomeBooks);
// ["Clean Code ยอดเยี่ยม!", "Designing Data-Intensive Applications ยอดเยี่ยม!", "Node.js in Action ยอดเยี่ยม!"]
console.log(books); // Array เดิมยังคงอยู่


const libraryBooks = [
  { id: 1, title: "Clean Code", available: true },
  { id: 2, title: "Node.js for Dummies", available: false },
  { id: 3, title: "The Pragmatic Programmer", available: true },
];

// ต้องการเฉพาะหนังสือที่ "พร้อมให้ยืม" (available: true)
const availableBooks = libraryBooks.filter((book) => {
  return book.available === true;
});

console.log(availableBooks);
// [{ id: 1, title: "Clean Code", available: true }, { id: 3, title: "The Pragmatic Programmer", available: true }]


const bookPrices = [150, 200, 120, 300];

// ต้องการหา "ผลรวม" ของราคาหนังสือทั้งหมด
const totalPrice = bookPrices.reduce((accumulator, currentPrice) => {
  return accumulator + currentPrice;
}, 0); // 0 คือค่าเริ่มต้นของ accumulator

console.log(totalPrice); // 770


// โจทย์ฝึก reduce(): รวมจำนวนหน้าทั้งหมดของคำสั่งซื้อ
const orderItems = [
  { title: "Domain-Driven Design", pages: 560 },
  { title: "Sprint", pages: 288 },
];

// TODO: ใช้ reduce() เพื่อหาจำนวนหน้ารวม (pages)

const totalPages = orderItems.reduce((total, item) => {
  return total + item.pages;
}, 0);

console.log(totalPages);


const libraryBooks2 = [
  { id: 1, title: "Clean Code", available: true },
  { id: 2, title: "Node.js for Dummies", available: false },
  { id: 3, title: "The Pragmatic Programmer", available: true },
];

// ต้องการค้นหาหนังสือที่มี id เป็น 2
const bookId2 = libraryBooks2.find((book) => book.id === 2);
console.log(bookId2);
// { id: 2, title: "Node.js for Dummies", available: false }

// ต้องการค้นหาหนังสือที่ชื่อ "NonExistent Book"
const nonExistentBook = libraryBooks2.find((book) => book.title === "NonExistent Book");
console.log(nonExistentBook);
// undefined


const queue = ["ใบหม่อน", "คริส", "เพชร"];

queue.forEach((name, index) => {
  console.log(`#${index + 1}: กำลังเตรียมหนังสือสำหรับคุณ ${name}`);
});


// โจทย์ฝึก forEach(): แสดงชื่อหนังสือที่จัดส่งวันนี้
const shippingList = [
  {title: "Start with Why", customer: "โฟกัส"},
  {title: "Thinking in Systems", customer: "กล้า"},
];

// TODO: ใช้ forEach() เพื่อ console.log "จัดส่ง [title] ให้ [customer]"

shippingList.forEach((item) => {
    console.log(`จัดส่ง ${item.title} ให้ ${item.customer}`)
})


const shelf = ["Clean Code", "You Don't Know JS", "Refactoring"];

const idx = shelf.findIndex((title) => title === "Refactoring");
console.log(idx); // 2


const categories = ["tech", "design", "business"];

console.log(categories.includes("tech")); // true
console.log(categories.includes("kids")); // false

const pages = [350, 120, 480, 90];

const asc = [...pages].sort((a, b) => a - b);
console.log(asc); // [90, 120, 350, 480]

const desc = [...pages].sort((a, b) => b - a);
console.log(desc); // [480, 350, 120, 90]


// โจทย์ฝึก sort(): เรียงชื่อหนังสือตาม ก-ฮ เพื่อใช้จัดชั้น
const shelfNames = ["ออยกับมหัศจรรย์ตัวโน้ต", "เก่งกว่าก่อนอ่าน", "โฟกัสทำงาน", "บัวกลางสมุทร"];

// TODO: ใช้ sort() เพื่อให้ชื่อเรียงตามตัวอักษร

// โจทย์ฝึก sort(): จัดอันดับหนังสือตามคะแนนรีวิวจากมากไปน้อย
const reviewScores = [
  {title: "Book A", score: 4.2},
  {title: "Book B", score: 4.9},
  {title: "Book C", score: 3.5},
];

// TODO: ใช้ sort() เพื่อจัด array นี้จาก score สูงไปต่ำ

const ascTitles = reviewScores.map(item => item.title).sort();
console.log("เรียงตามชื่อ (A-Z):", ascTitles); 

const descScores = reviewScores.map(item => item.score).sort((a, b) => b - a);
console.log("เรียงคะแนน (มากไปน้อย):", descScores); 

const sortedFullData = [...reviewScores].sort((a, b) => b.score - a.score);
console.log("ข้อมูลทั้งหมดเรียงตามคะแนน:", sortedFullData);