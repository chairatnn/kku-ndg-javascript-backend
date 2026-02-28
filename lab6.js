const couponCode = "";

if (!couponCode) {
  console.log("ยังไม่ได้กรอกคูปอง");
}

console.log(Boolean("")); // false  (string ว่าง = falsy)
console.log(Boolean("0")); // true  (มีตัวอักษรอยู่ = truthy)
console.log(Boolean(0)); // false  (เลข 0 = falsy)
console.log(Boolean([])); // true  (array เปล่า = truthy)
console.log(Boolean({})); // true  (object เปล่า = truthy)