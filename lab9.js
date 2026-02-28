// ฟังก์ชันทักทายลูกค้าที่แวะมาที่ร้านหนังสือ
function welcomeCustomer(name, year) {
  console.log("ยินดีต้อนรับสู่ร้านหนังสือ BookVerse, คุณ " + name + "!" + ` อายุ ${2026 - year} ปี`);
}

// เรียกใช้งานฟังก์ชัน (Calling the function)
welcomeCustomer("ลูกพีช");
welcomeCustomer("ไชยรัตน์", 1978);


function calculateOrderTotal(pricePerBook, quantity) {
  const subtotal = pricePerBook * quantity;
  return subtotal; // ส่งผลลัพธ์กลับไปแทนที่ตำแหน่งที่เรียกใช้
}

const firstOrder = calculateOrderTotal(350, 2);
console.log(`ยอดสั่งซื้อหนังสือ: ${firstOrder} บาท`);


function createMembershipCard(name = "Guest", tier = "regular") {
  return `${name} (สมาชิกระดับ ${tier})`;
}

console.log(createMembershipCard()); // Guest (สมาชิกระดับ regular)
console.log(createMembershipCard("อิงฟ้า", "premium")); // อิงฟ้า (สมาชิกระดับ premium)