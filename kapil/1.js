let students = [
    { name: "Kapil", marks: 85 },
    { name: "Rahul", marks: 45 },
    { name: "Amit", marks: 70 },
    { name: "Jay", marks: 30 },
    { name: "Raj", marks: 90 }
];


let result = students.map(s => ({
    ...s,
    status: s.marks >= 35 ? "Pass" : "Fail"
}));

console.log("Student Results:");

result.forEach(s => {
    console.log(`${s.name} - ${s.marks} - ${s.status}`);
});


let passed = students.filter(s => s.marks >= 35);

console.log("\nPassed Students:");
console.log(passed);


let total = students.reduce((sum, s) => sum + s.marks, 0);

let average = total / students.length;

console.log("Average Marks:", average);
