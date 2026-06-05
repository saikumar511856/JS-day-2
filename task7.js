let shirt = 600;
let pant = 800;
let shoe = 1300;

let totalBill = shirt + pant + shoe;
let cartDiscount = totalBill * 0.10;
let finalCartAmount = totalBill - cartDiscount;

console.log(`Final amount: ${finalCartAmount}`);