let employees = [
  { name: "A", salary: 20000 },
  { name: "B", salary: 35000 },
  { name: "C", salary: 50000 },
  { name: "D", salary: 70000 }
];

let increasedSalary = employees.map(emp => ({
  name: emp.name,
  salary: emp.salary + 5000
}));
console.log("After map():", increasedSalary);

let highSalary = employees.filter(emp => emp.salary > 30000);
console.log("After filter():", highSalary);

let findEmployee = employees.find(emp => emp.salary === 50000);
console.log("After find():", findEmployee);

let totalSalary = employees.reduce((total, emp) => total + emp.salary, 0);
console.log("After reduce():", totalSalary);

let anyHighSalary = employees.some(emp => emp.salary > 60000);
console.log("After some():", anyHighSalary);

let allAbove15000 = employees.every(emp => emp.salary > 15000);
console.log("After every():", allAbove15000);