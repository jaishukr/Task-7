let fruits = ["Apple", "Orange", "Banana"];

console.log("Original Array:", fruits);

fruits.push("Mango");
console.log("After push():", fruits);

fruits.pop();
console.log("After pop():", fruits);

fruits.shift();
console.log("After shift():", fruits);

fruits.unshift("Grapes");
console.log("After unshift():", fruits);

fruits.splice(1, 1, "Pineapple");
console.log("After splice():", fruits);

let newFruits = fruits.slice(0, 2);
console.log("After slice():", newFruits);
console.log("Original Array after slice():", fruits);