

// 1. Personalized Greeting
/*
let userName = prompt("Enter your name:");
let age = Number(prompt("Enter your age:"));
let birthYear = new Date().getFullYear() - age;
console.log("Hello " + userName + "! You are " + age + " years old and you were born around " + birthYear);
*/

// 2. Currency Converter
/*
let egp = Number(prompt("Enter amount in EGP:"));
let usd = egp / 47.22;
let eur = egp / 54.35;
let gbp = egp / 61.95;
console.log(egp + " EGP = $" + usd.toFixed(2) + " USD, €" + eur.toFixed(2) + " EUR, £" + gbp.toFixed(2) + " GBP");
*/

// 3. Even or Odd Checker
/*
let number = Number(prompt("Enter a number:"));
if (number % 2 === 0) {
  console.log(number + " is an even number");
} else {
  console.log(number + " is an odd number");
}
*/

// 4. Time of Day Greeting
/*
let hour = 14; // غيّر الرقم إلى قيمة من 0 إلى 23.
if (hour >= 0 && hour <= 11) {
  console.log("Good morning!");
} else if (hour >= 12 && hour <= 17) {
  console.log("Good afternoon!");
} else if (hour >= 18 && hour <= 23) {
  console.log("Good evening!");
} else {
  console.log("Invalid hour");
}
*/

// 5. Average Score Calculator
/*
let score1 = Number(prompt("Enter the first score:"));
let score2 = Number(prompt("Enter the second score:"));
let score3 = Number(prompt("Enter the third score:"));
let average = (score1 + score2 + score3) / 3;
let status = average >= 50 ? "Pass" : "Fail";
console.log("Average: " + average.toFixed(2) + ", Status: " + status);
*/

// 6. Simple Calculator
/*
let num1 = Number(prompt("Enter the first number:"));
let operator = prompt("Enter an operator (+, -, *, /):");
let num2 = Number(prompt("Enter the second number:"));
let result;

switch (operator) {
  case "+":
    result = num1 + num2;
    break;
  case "-":
    result = num1 - num2;
    break;
  case "*":
    result = num1 * num2;
    break;
  case "/":
    if (num2 === 0) {
      console.log("Cannot divide by zero");
    } else {
      result = num1 / num2;
    }
    break;
  default:
    console.log("Invalid operator");
}

if (result !== undefined) {
  console.log(num1 + " " + operator + " " + num2 + " = " + result);
}
*/

// 7. Multiplication Table
/*
let number = Number(prompt("Enter a number:"));
for (let i = 1; i <= 10; i++) {
  console.log(number + " x " + i + " = " + (number * i));
}
*/

// 8. Even Numbers Printer
/*
for (let number = 2; number <= 10; number += 2) {
  console.log(number);
}
*/

// 9. Factorial Calculator
/*
let factorial = 1;
for (let number = 5; number >= 1; number--) {
  factorial *= number;
}
console.log(factorial);
*/

// 10. Smallest Integer Finder
/*
let n = 0;
while (n * n <= 50) {
  n++;
}
console.log(n);
*/

// 11. Value Swapper
/*
let num1 = Number(prompt("Enter the first number:"));
let num2 = Number(prompt("Enter the second number:"));

num1 = num1 + num2;
num2 = num1 - num2;
num1 = num1 - num2;

console.log("After Swapping: num1=" + num1 + ", num2=" + num2);
*/

// 12. Movie Access Checker
/*
let age = Number(prompt("Enter your age:"));
let ticketAnswer = prompt("Do you have a ticket? (yes/no):");
let hasTicket = ticketAnswer.trim().toLowerCase() === "yes";
let canEnter = age >= 18 || hasTicket;
console.log("Access granted: " + canEnter);
*/

// 13. Largest Number Finder
/*
let a = Number(prompt("Enter the first number:"));
let b = Number(prompt("Enter the second number:"));
let c = Number(prompt("Enter the third number:"));
let largest;

if (a > b) {
  if (a > c) {
    largest = a;
  } else {
    largest = c;
  }
} else {
  if (b > c) {
    largest = b;
  } else {
    largest = c;
  }
}

console.log("Largest number is: " + largest);
*/

// 14. Salary Calculator
/*
let hours = Number(prompt("Enter hours worked:"));
let rate = Number(prompt("Enter hourly rate:"));
let regularHours = hours > 40 ? 40 : hours;
let overtimeHours = hours > 40 ? hours - 40 : 0;
let regularPay = regularHours * rate;
let overtimePay = overtimeHours * rate * 1.5;
let totalPay = regularPay + overtimePay;

console.log(
  "Regular: $" + regularPay +
  ", Overtime: $" + overtimePay +
  ", Total: $" + totalPay
);
*/

// 15. BMI Calculator
/*
let weight = Number(prompt("Enter your weight in kilograms:"));
let height = Number(prompt("Enter your height in meters:"));
let bmi = weight / (height * height);
let category;

if (bmi < 18.5) {
  category = "Underweight";
} else if (bmi < 25) {
  category = "Normal weight";
} else if (bmi < 30) {
  category = "Overweight";
} else {
  category = "Obese";
}

console.log("BMI: " + bmi.toFixed(2) + " - " + category);
*/

// 16. Shopping Cart Total
/*
let subtotal = Number(prompt("Enter purchase amount:"));
let tax = subtotal * 0.10;
let discount = subtotal > 100 ? subtotal * 0.05 : 0;
let finalPrice = subtotal + tax - discount;

console.log(
  "Subtotal: $" + subtotal +
  ", Tax: $" + tax +
  ", Discount: $" + discount +
  ", Final: $" + finalPrice
);
*/

// 17. ATM Simulator
/*
let operation = Number(
  prompt("Choose operation: 1 = Balance, 2 = Withdraw, 3 = Deposit")
);
let currentBalance = Number(prompt("Enter current balance:"));
let amount;

switch (operation) {
  case 1:
    console.log("Your balance is: $" + currentBalance);
    break;

  case 2:
    amount = Number(prompt("Enter amount to withdraw:"));
    if (amount > currentBalance) {
      console.log("Insufficient balance");
    } else {
      currentBalance -= amount;
      console.log("Withdrew $" + amount + ". New balance: $" + currentBalance);
    }
    break;

  case 3:
    amount = Number(prompt("Enter amount to deposit:"));
    currentBalance += amount;
    console.log("Deposited $" + amount + ". New balance: $" + currentBalance);
    break;

  default:
    console.log("Invalid operation");
}
*/

// 18. FizzBuzz
/*
for (let number = 1; number <= 100; number++) {
  if (number % 3 === 0 && number % 5 === 0) {
    console.log("FizzBuzz");
  } else if (number % 3 === 0) {
    console.log("Fizz");
  } else if (number % 5 === 0) {
    console.log("Buzz");
  } else {
    console.log(number);
  }
}
*/

// 19. Star Pattern Printer
/*
let rows = Number(prompt("Enter number of rows:"));

for (let row = 1; row <= rows; row++) {
  let line = "";

  for (let star = 1; star <= row; star++) {
    line += "*";
  }

  console.log(line);
}
*/

// 20. Sum of Digits
/*
let inputNumber = prompt("Enter a number:");
let digits = String(Math.abs(Number(inputNumber)));
let sum = 0;

for (let i = 0; i < digits.length; i++) {
  sum += Number(digits[i]);
}

console.log("Sum of digits: " + sum);
*/