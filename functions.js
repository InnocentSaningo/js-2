// === STRING MANIPULATION FUNCTIONS ===

// 1. Reverse a string
function reverseString(str) {
  return str.split('').reverse().join('');
}

// 2. Count characters
function countCharacters(str) {
  return str.length;
}

// 3. Capitalize each word
function capitalizeWords(sentence) {
  return sentence
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

// === ARRAY FUNCTIONS ===

// 4. Find maximum in an array
function findMax(arr) {
  return Math.max(...arr);
}

// 5. Find minimum in an array
function findMin(arr) {
  return Math.min(...arr);
}

// 6. Sum of array
function sumArray(arr) {
  return arr.reduce((acc, val) => acc + val, 0);
}

// 7. Filter array based on a condition
function filterArray(arr, conditionFunc) {
  return arr.filter(conditionFunc);
}

// === MATHEMATICAL FUNCTIONS ===

// 8. Factorial
function factorial(n) {
  if (n < 0) return undefined;
  if (n === 0 || n === 1) return 1;
  return n * factorial(n - 1);
}

// 9. Prime number check
function isPrime(num) {
  if (num <= 1) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
}

// 10. Fibonacci sequence (up to n terms)
function fibonacci(n) {
  const fib = [];
  for (let i = 0; i < n; i++) {
    if (i === 0) fib.push(0);
    else if (i === 1) fib.push(1);
    else fib.push(fib[i - 1] + fib[i - 2]);
  }
  return fib;
}

// === TESTING OUTPUT ===
console.log("---- STRING FUNCTIONS ----");
console.log("Reverse: ", reverseString("hello"));                       // "olleh"
console.log("Character count: ", countCharacters("hello world"));       // 11
console.log("Capitalized: ", capitalizeWords("hello world today"));     // "Hello World Today"

console.log("\n---- ARRAY FUNCTIONS ----");
const nums = [3, 7, 2, 9, 1];
console.log("Max: ", findMax(nums));                                    // 9
console.log("Min: ", findMin(nums));                                    // 1
console.log("Sum: ", sumArray(nums));                                   // 22
console.log("Filtered (x > 5): ", filterArray(nums, x => x > 5));       // [7, 9]

console.log("\n---- MATH FUNCTIONS ----");
console.log("Factorial of 5: ", factorial(5));                          // 120
console.log("Is 7 prime?: ", isPrime(7));                               // true
console.log("Fibonacci(8): ", fibonacci(8));                            // [0,1,1,2,3,5,8,13]
