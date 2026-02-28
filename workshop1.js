const member = true;
const cost = 1000;

if (member === true && cost >= 800) {
  console.log("ส่งฟรี + คูปองส่วนลด");
} else if (member === false && cost >= 500) {
  console.log("ส่งฟรี");
} else {
  console.log("ค่าส่ง 50 บาท");
}

const stock = 13;

if (stock <= 3) {
  console.log("สีแดง");
} else if (stock <= 10) {
  console.log("สีเหลือง");
} else {
  console.log("สีเขียว");
}

const section = "fiction";

switch (section) {
  case "fiction":
    console.log(`This is ${section} zone`);
    break;
  case "tech":
    console.log(`This is ${section} zone`);
    break;
  case "children":
    console.log(`This is ${section} zone`);
    break;
  default:
    console.log("สอบถามพนักงานได้เลย");
}

const orderDetail = {
  total: 1000, // ยอดสั่งซื้อ
  hasCoupon: true, // true, false
  memberTier: "Gold", // "Silver", "Gold"
};

// กรณีที่มี coupon -5%
// กรณีที่เป็น Gold -10%
// กรณีที่เป็น Silver -5%

let paid = orderDetail.total;

if (orderDetail.hasCoupon) {
  paid = orderDetail.total - orderDetail.total * 0.05;
}
if (orderDetail.memberTier === "Gold") {
  paid = paid - paid * 0.1;
} else if (orderDetail.memberTier === "Silver") {
  paid = paid - paid * 0.05;
}

console.log(`Total paid: ${paid}`);
