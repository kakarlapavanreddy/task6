alert();

// JavaScript Array & String Methods – Complete
// Professional Task Sheet

// SECTION 1 – Array Higher Order Methods Tasks

// Task 1 – forEach() Practice
// let subjects = ["Maths", "Science", "English", "History"]
// Requirements:
// • Use forEach()
// • Print Subject 1: Maths ... Subject 4: History
// • Store result in a variable
// • Question: Why does forEach() return undefined?

let subjects = ["Maths", "Science", "English", "History"];

let result = subjects.forEach((sub, index) => {
  console.log(`Subject ${index + 1}: ${sub}`);
});

console.log(result);

// Task 2 – map() Practice
// let prices = [100, 200, 300, 400]
// Requirements:
// • Use map()
// • Add 10% GST
// • Return new array
// • Expected Output: [110, 220, 330, 440]

let prices = [100, 200, 300, 400];

let updatedPrices = prices.map((price) => price + price * 0.1);

console.log(updatedPrices);

// Task 3 – filter() Practice
// let students = [
//  { name: "A", marks: 45 },
//  { name: "B", marks: 75 },
//  { name: "C", marks: 35 },
//  { name: "D", marks: 85 }
// ]
// Requirements:
// • Use filter()
// • Get students scoring above 50
// • Print filtered array

let students = [
  { name: "A", marks: 45 },
  { name: "B", marks: 75 },
  { name: "C", marks: 35 },
  { name: "D", marks: 85 },
];

let passedStudents = students.filter((s) => s.marks > 50);

console.log(passedStudents);

// Task 4 – find() Practice
// Use same students array
// Requirements:
// • Use find()
// • Find first student scoring above 50
// • Print that object
// • Question: Difference between filter() and find()?

let topper = students.find((s) => s.marks > 50);

console.log(topper);

// Task 5 – reduce() Practice
// let cart = [
//  { item: "Shirt", price: 1000 },
//  { item: "Shoes", price: 2000 },
//  { item: "Watch", price: 3000 }
// ]
// Requirements:
// • Use reduce()
// • Calculate total price
// • Bonus: Add 5% tax inside reduce()

let cart = [
  { item: "Shirt", price: 1000 },
  { item: "Shoes", price: 2000 },
  { item: "Watch", price: 3000 },
];

let total = cart.reduce((sum, c) => sum + c.price, 0);
let totalWithTax = total + total * 0.05;

console.log("Total:", total);
console.log("Total with tax:", totalWithTax);

// Task 6 – some() Practice
// let numbers = [1, 3, 5, 7, 8]
// Requirement:
// • Check if at least one number is even
// • Output: true

let numbers = [1, 3, 5, 7, 8];

console.log(numbers.some((n) => n % 2 === 0));

// Task 7 – every() Practice
// let ages = [22, 25, 19, 30]
// Requirement:
// • Check if all ages are above 18

let ages = [22, 25, 19, 30];

console.log(ages.every((age) => age > 18));

// Task 8 – sort() Practice
// let salaries = [50000, 10000, 70000, 30000]
// Requirements:
// • Sort ascending
// • Sort descending
// • Explain why normal sort() fails for numbers

let salaries = [50000, 10000, 70000, 30000];

let asc = [...salaries].sort((a, b) => a - b);
let desc = [...salaries].sort((a, b) => b - a);

console.log(asc);
console.log(desc);

// Task 9 – Array Conversion Methods
// let arr = [10, 20, 30, 40]
// Requirements:
// • Convert using toString()
// • Convert using join("-")
// • Expected Output: 10-20-30-40

let arr = [10, 20, 30, 40];

console.log(arr.toString());
console.log(arr.join("-"));

// SECTION 2 – String Methods Tasks

// Task 10 – charAt() & charCodeAt()
// let word = "Developer"
// Requirements:
// • Get character at index 4
// • Get ASCII value of character at index 4

let word = "Developer";

console.log(word.charAt(4));
console.log(word.charCodeAt(4));

// Task 11 – slice()
// let company = "StacklyCompany"
// Extract: Company

let company = "StacklyCompany";

console.log(company.slice(7));

// Task 12 – Case Conversion
// let userInput = "javaScript"
// • Convert to uppercase
// • Convert to lowercase

let userInput = "javaScript";

console.log(userInput.toUpperCase());
console.log(userInput.toLowerCase());

// Task 13 – trim()
// let email = "   naveen@gmail.com   "
// Remove unwanted spaces

let email = "   pavan@gmail.com   ";

console.log(email.trim());

// Task 14 – includes()
// let message = "Welcome to JavaScript Training"
// Check if "JavaScript" exists

let message = "Welcome to JavaScript Training";

console.log(message.includes("JavaScript"));

// Task 15 – split()
// let movie = "spider-man-no-way-home"
// Convert into array

let movie = "spider-man-no-way-home";

console.log(movie.split("-"));

// Task 16 – indexOf() & lastIndexOf()
// let text = "programming"
// • Find first index of 'm'
// • Find last index of 'm'

let text = "programming";

console.log(text.indexOf("m"));
console.log(text.lastIndexOf("m"));

// Task 17 – replace()
// let tech = "I love python"
// Replace python with javascript

let tech = "I love python";

console.log(tech.replace("python", "javascript"));

// Task 18 – startsWith() & endsWith()
// let filename = "report.pdf"
// • Check if starts with "report"
// • Check if ends with ".pdf"

let filename = "report.pdf";

console.log(filename.startsWith("report"));
console.log(filename.endsWith(".pdf"));

// Task 19 – repeat()
// let star = "*"
// Print 10 stars using repeat()

let star = "*";

console.log(star.repeat(10));

// FINAL TEAM CHALLENGE – Employee Report System
// let employees = [
//  { name: "Naveen", salary: 50000 },
//  { name: "Arun", salary: 30000 },
//  { name: "Kiran", salary: 70000 }
// ]
// Requirements:
// • Convert names to uppercase using map()
// • Filter salary > 40000
// • Find first salary > 60000
// • Calculate total salary using reduce()
// • Sort salaries descending

let employees = [
  { name: "Naveen", salary: 50000 },
  { name: "Arun", salary: 30000 },
  { name: "Kiran", salary: 70000 },
];

let upperNames = employees.map((e) => ({ ...e, name: e.name.toUpperCase() }));
let filtered = upperNames.filter((e) => e.salary > 40000);
let firstHigh = employees.find((e) => e.salary > 60000);
let totalSalary = employees.reduce((sum, e) => sum + e.salary, 0);
let sorted = [...employees].sort((a, b) => b.salary - a.salary);

console.log(upperNames);
console.log(filtered);
console.log(firstHigh);
console.log(totalSalary);
console.log(sorted);
