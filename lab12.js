for (let shelf = 1; shelf <= 3; shelf++) {
  let line = "";
  for (let row = 1; row <= 3; row++) {
    line += `ชั้น ${shelf}-แถว ${row} `;
  }
  console.log(line);
}
// ผลลัพธ์
// ชั้น 1-แถว 1 ชั้น 1-แถว 2 ชั้น 1-แถว 3 
// ชั้น 2-แถว 1 ชั้น 2-แถว 2 ชั้น 2-แถว 3 
// ชั้น 3-แถว 1 ชั้น 3-แถว 2 ชั้น 3-แถว 3 


const bookCategories = ["Programming", "Science Fiction", "History"];

for (let i = 0; i < bookCategories.length; i++) {
  // i คือ index ที่เริ่มจาก 0
  // bookCategories[i] คือการเข้าถึงข้อมูลใน Array ณ ตำแหน่งนั้น
  console.log("หมวดหมู่: " + bookCategories[i]);
}
// ผลลัพธ์:
// หมวดหมู่: Programming
// หมวดหมู่: Science Fiction
// หมวดหมู่: History


// โครงสร้าง: while (เงื่อนไข) { ... }

let boxCount = 0;
while (boxCount < 3) {
  console.log("ยกกล่องหนังสือใบที่ " + (boxCount + 1));
  boxCount++; // อย่าลืมเพิ่มค่าตัวแปรควบคุม เพื่อไม่ให้เกิด Infinite Loop!
}
// ผลลัพธ์:
// ยกกล่องหนังสือใบที่ 1
// ยกกล่องหนังสือใบที่ 2
// ยกกล่องหนังสือใบที่ 3

const shippingTasks = ["ห่อหนังสือ", "พิมพ์ใบปะหน้า", "เรียกขนส่ง"];

while (shippingTasks.length > 0) {
  const currentTask = shippingTasks.shift();
  console.log(`กำลังดำเนินการ: ${currentTask}`);
}
// ผลลัพธ์:
// กำลังดำเนินการ: ห่อหนังสือ
// กำลังดำเนินการ: พิมพ์ใบปะหน้า
// กำลังดำเนินการ: เรียกขนส่ง


