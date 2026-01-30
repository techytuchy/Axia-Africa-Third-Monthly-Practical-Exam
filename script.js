//Question 1
//Even or Odd Checker
let number = 9;
if (number % 2 == 0) {
  console.log(`${number} is an even number.`);
} else {
  console.log(`${number} is an odd number.`);
}

//Question 2
//Age Eligibility Checker
let age = 20;
if (age >= 18) {
  console.log("You are eligible to vote.");
} else {
  console.log("You are not eligible to vote.");
}

//Question 3
//Grade Evaluator
let grade = 80;
if (grade >= 70) {
  console.log("A");
} else if (grade >= 60) {
  console.log("B");
} else if (grade >= 50) {
  console.log("C");
} else if (grade <= 50) {
  console.log("Fail");
}

//Question 4
//Login Validation
let username = "admin";
let password = "1234";
if (username == "admin" && password == "1234") {
  console.log("Login successful");
} else {
  console.log("Invalid credentials");
}

//Question 5
//Product Discount Calculator
const product = {
  name: "bag",
  price: 20000,
  isMember: true,
};
if (product.isMember === true) {
  console.log(`Price is ${product.price - 0.1 * product.price}`);
} else {
  console.log(`Price is ${product.price}`);
}
