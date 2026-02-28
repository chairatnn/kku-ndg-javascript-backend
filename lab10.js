async function prepareShipping() {
  const packingMessage = await packBookOrder();
  console.log(packingMessage);
  console.log("อัปเดตสถานะ: พร้อมส่งให้ลูกค้า!");
}

prepareShipping();