let students = [
  {
    name: "Naveen",
    id: 101,
    mark: 85
  },
  {
    name: "John",
    id: 102,
    mark: 45
  },
  {
    name: "Arun",
    id: 103,
    mark: 25
  }
];

console.log("All Students:");
for (let i = 0; i < students.length; i++) {
  console.log(students[i]);
}

console.log("\nStudent Names:");
for (let i = 0; i < students.length; i++) {
  console.log(students[i].name);
}

console.log("\nStudent with ID 102:");
let found = false;

for (let i = 0; i < students.length; i++) {
  if (students[i].id === 102) {
    console.log(students[i]);
    found = true;
    break;
  }
}

if (!found) {
  console.log("Student not found.");
}

console.log("\nPassed Students:");
for (let i = 0; i < students.length; i++) {
  if (students[i].mark >= 35) {
    console.log(students[i]);
  }
}

let totalStudents = students.length;
console.log("\nTotal Students:", totalStudents);