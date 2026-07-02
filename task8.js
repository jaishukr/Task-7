let score = [10, 25, 40, 60, 80, 100];

let highest = Math.max(...score);

let lowest = Math.min(...score);

let total = score.reduce((sum, value) => sum + value, 0);

let average = total / score.length;

console.log("Highest Score:", highest);
console.log("Lowest Score:", lowest);
console.log("Total Score:", total);
console.log("Average Score:", average);