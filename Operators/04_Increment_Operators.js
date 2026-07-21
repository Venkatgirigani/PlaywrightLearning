let b = 10;
console.log(++b + b + b++); // Output: 33
console.log(b); // Output: 12

let i = 1;
let result = (i++ + ++i + i++); //  1 + 3 + 3 = 7
console.log(result); // Output: 7
console.log(result, i); // Output: 7, 4

let x = 5;
console.log(x++ + ++x + x++); // Output: 19

let m= 10;
let n = ++m;
console.log(n); // Output: 11

let c = 10;
console.log(c++); // Output: 10
//console.log(c); // Output: 11

let a = 100;

console.log(a++ + ++a +a++ + ++a);// 100 + 102 + 102 + 104 = 408

console.log(a)// Output: 105