const dayOfWeek = "Saturday";

switch (dayOfWeek) {
  case "Saturday":
  case "Sunday":
    console.log("เปิดร้าน 10:00-20:00");
    break;
  case "Monday":
    console.log("ปิดร้านเพื่อจัดสต็อก");
    break;
  default:
    console.log("เปิดร้าน 09:00-19:00");
}