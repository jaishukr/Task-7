let employees = [
  {
    name: "Naveen",
    salary: 30000
  },
  {
    name: "John",
    salary: 45000
  },
  {
    name: "Arun",
    salary: 60000
  }
];

let highest = employees[0];

for (let i = 1; i < employees.length; i++) {
  if (employees[i].salary > highest.salary) {
    highest = employees[i];
  }
}

console.log("Highest Salary:");
console.log(highest);

let lowest = employees[0];

for (let i = 1; i < employees.length; i++) {
  if (employees[i].salary < lowest.salary) {
    lowest = employees[i];
  }
}

console.log("\nLowest Salary:");
console.log(lowest);

console.log("\nEmployees after ₹5000 Bonus:");

for (let i = 0; i < employees.length; i++) {
  employees[i].salary += 5000;
  console.log(employees[i]);
}

let totalSalary = 0;

for (let i = 0; i < employees.length; i++) {
  totalSalary += employees[i].salary;
}

console.log("\nTotal Salary:", totalSalary);

console.log("\nEmployees earning above ₹40,000:");

for (let i = 0; i < employees.length; i++) {
  if (employees[i].salary > 40000) {
    console.log(employees[i]);
  }
}