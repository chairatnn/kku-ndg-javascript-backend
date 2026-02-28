const stock = 8;

if (stock > 10) {
  console.log("สินค้าใน stock มากกว่า 10 เล่ม");
} else if (stock > 0) {
  console.log("มีสิ้นค้าใน stock แต่ไม่เกิน 10 เล่ม");
} else {
  console.log("สินค้าหมด");
}

console.log(1 == "1");   // true  (ถูกแปลงชนิดให้เท่ากันก่อน)
console.log(1 === "1");  // false (คนละชนิด: number vs string)

const isMember = true;
const total = 850;

if (isMember && total >= 500) {
  console.log("สมาชิกซื้อครบ 500 รับส่วนลดเพิ่ม!");
}

if (!isMember || total < 500) {
  console.log("เชิญสมัครสมาชิกเพื่อรับสิทธิ์เพิ่มเติม");
}