let price = 2000;
let discount = price > 1000 ? price * 0.20 : 0;
let finalAmount = price - discount;

console.log(`Final Amount: ${finalAmount}`);