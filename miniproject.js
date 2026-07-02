// Employee Payroll System

let employees = [
  { id: 1, name: "Arul", salary: 25000 },
  { id: 2, name: "Baasha", salary: 45000 },
  { id: 3, name: "Chitti", salary: 55000 },
  { id: 4, name: "Deva", salary: 70000 }
];

// View Employees
function viewEmployees() {
  console.log("\nEmployee List");
  employees.forEach(emp =>
    console.log(`ID: ${emp.id}, Name: ${emp.name}, Salary: ₹${emp.salary}`)
  );
}

// Search Employee by ID
function searchEmployee(id) {
  let emp = employees.find(e => e.id === id);

  if (emp) {
    console.log(`Found: ${emp.name} - ₹${emp.salary}`);
  } else {
    console.log("Employee Not Found");
  }
}

// Add Bonus (Callback)
function addBonus(callback) {
  employees = employees.map(emp => ({
    ...emp,
    salary: emp.salary + 5000
  }));

  callback();
}

function bonusMessage() {
  console.log("Bonus Added Successfully!");
}

// Highest Salary
function highestSalary() {
  let emp = employees.reduce((a, b) =>
    a.salary > b.salary ? a : b
  );

  console.log(`Highest Salary: ${emp.name} - ₹${emp.salary}`);
}

// Lowest Salary
function lowestSalary() {
  let emp = employees.reduce((a, b) =>
    a.salary < b.salary ? a : b
  );

  console.log(`Lowest Salary: ${emp.name} - ₹${emp.salary}`);
}

// Total Salary
function totalSalary() {
  let total = employees.reduce((sum, emp) => sum + emp.salary, 0);

  console.log(`Total Salary = ₹${total}`);
}

// Filter Salary Above 40000
function salaryAbove40000() {
  let result = employees.filter(emp => emp.salary > 40000);

  console.log("\nSalary Above ₹40,000");
  result.forEach(emp =>
    console.log(`${emp.name} - ₹${emp.salary}`)
  );
}

// Employee Report
function employeeReport() {
  console.log("\nEmployee Report");

  employees.forEach(emp => {
    console.log(`${emp.name} earns ₹${emp.salary}`);
  });
}

// Current Date & Time
function currentDateTime() {
  let now = new Date();

  console.log("\nCurrent Date & Time");
  console.log(now.toLocaleString());
}

// Fetch API
function fetchEmployees() {
  fetch("https://jsonplaceholder.typicode.com/users")
    .then(response => response.json())
    .then(data => {
      console.log("\nEmployees from API");

      data.forEach(user =>
        console.log(user.name)
      );
    })
    .catch(error => console.log(error));
}

// Menu
let choice = Number(prompt(`
Employee Payroll System

1. View Employees
2. Search Employee by ID
3. Add Bonus
4. Highest Salary
5. Lowest Salary
6. Total Salary
7. Salary Above ₹40,000
8. Employee Report
9. Current Date & Time
10. Fetch Employee Data
11. Exit
`));

switch (choice) {

  case 1:
    viewEmployees();
    break;

  case 2:
    let id = Number(prompt("Enter Employee ID"));
    searchEmployee(id);
    break;

  case 3:
    addBonus(bonusMessage);
    viewEmployees();
    break;

  case 4:
    highestSalary();
    break;

  case 5:
    lowestSalary();
    break;

  case 6:
    totalSalary();
    break;

  case 7:
    salaryAbove40000();
    break;

  case 8:
    employeeReport();
    break;

  case 9:
    currentDateTime();
    break;

  case 10:
    fetchEmployees();
    break;

  case 11:
    console.log("Thank You!");
    break;

  default:
    console.log("Invalid Choice");
}