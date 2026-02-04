//-------------------------------
// P1: Print all even numbers from 1 to 10
for (let i = 1; i <= 10; i++) {
  if (i % 2 === 0) {
    console.log(i);
  }
}

//-------------------------------
// P2: Print multiplication table of a number entered by user
let tableNum = Number(prompt("Enter a number for table:"));

for (let i = 1; i <= 10; i++) {
  console.log(tableNum + " x " + i + " = " + (tableNum * i));
}

//-------------------------------
// P3: Find sum of numbers between a and b
let start = Number(prompt("Enter starting number:"));
let end = Number(prompt("Enter ending number:"));
let total = 0;

for (let i = start; i <= end; i++) {
  total += i;
}

console.log("Total sum is:", total);

//-------------------------------
// P4: Print numbers from 10 to 1
for (let i = 10; i >= 1; i--) {
  console.log(i);
}

//-------------------------------
// P5: Print square of a number entered by user
let squareValue = Number(prompt("Enter a number to find its square:"));
console.log("Square is:", squareValue * squareValue);

//-------------------------------
// P6: Count even and odd numbers between two values
let firstNum = Number(prompt("Enter first number:"));
let secondNum = Number(prompt("Enter second number:"));
let even = 0;
let odd = 0;

for (let i = firstNum; i <= secondNum; i++) {
  if (i % 2 === 0) {
    even++;
  } else {
    odd++;
  }
}

console.log("Even numbers:", even);
console.log("Odd numbers:", odd);

//-------------------------------
// P7: Find factorial of a number
let factInput = Number(prompt("Enter a number for factorial:"));
let fact = 1;

for (let i = 1; i <= factInput; i++) {
  fact *= i;
}

console.log("Factorial is:", fact);

//-------------------------------
// P8: Print a triangle using stars
let lines = Number(prompt("Enter number of rows:"));
let pattern = "";

for (let i = 1; i <= lines; i++) {
  pattern += "*";
  console.log(pattern);
}

//-------------------------------
// P9: Print all prime numbers between two numbers
let primeStart = Number(prompt("Enter first number for prime range:"));
let primeEnd = Number(prompt("Enter second number for prime range:"));

for (let i = primeStart; i <= primeEnd; i++) {
  let prime = i > 1;

  for (let j = 2; j < i; j++) {
    if (i % j === 0) {
      prime = false;
      break;
    }
  }

  if (prime) {
    console.log(i);
  }
}

//-------------------------------
// P10: Print all odd numbers between two values
let oddStart = Number(prompt("Enter starting number:"));
let oddEnd = Number(prompt("Enter ending number:"));

for (let i = oddStart; i <= oddEnd; i++) {
  if (i % 2 !== 0) {
    console.log(i);
  }
}
//-------------------------------
