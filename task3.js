let products = [
  {
    name: "Laptop",
    price: 50000
  },
  {
    name: "Mouse",
    price: 500
  },
  {
    name: "Keyboard",
    price: 1500
  }
];

console.log("Product Names:");
for (let i = 0; i < products.length; i++) {
  console.log(products[i].name);
}

let totalBill = 0;

for (let i = 0; i < products.length; i++) {
  totalBill += products[i].price;
}

console.log("\nTotal Bill: ₹" + totalBill);

console.log("\nSearch Product: Mouse");

let found = false;

for (let i = 0; i < products.length; i++) {
  if (products[i].name === "Mouse") {
    console.log(products[i]);
    found = true;
    break;
  }
}

if (!found) {
  console.log("Product not found");
}

console.log("\nProducts after 10% Discount:");

for (let i = 0; i < products.length; i++) {
  products[i].price = products[i].price - (products[i].price * 10 / 100);
  console.log(products[i]);
}

let finalBill = 0;

for (let i = 0; i < products.length; i++) {
  finalBill += products[i].price;
}

console.log("\nFinal Bill: ₹" + finalBill);