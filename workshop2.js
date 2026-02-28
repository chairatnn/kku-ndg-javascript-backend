function formatCustomerName(firstName, lastName) {
  return "${firstName} ${lastName}";
}

console.log(formatCustomerName("Chairat", "N"));


function getBookPriceAfterDiscount(price, discountPercent = 10) {
  return (price = price - (price * discountPercent) / 100);
}

console.log(getBookPriceAfterDiscount(100));
console.log(getBookPriceAfterDiscount(100, 15));
