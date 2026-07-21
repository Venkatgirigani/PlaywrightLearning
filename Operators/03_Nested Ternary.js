// Ternary operators(conditional operators) are used to assign a value to a variable based on a condition.
//  It is a shorthand way of writing an if-else statement.
let age = 10;
let isAdult = age >= 18 ? true : false;
console.log(isAdult); // false
// condition ?  value(if true)  : value (if false)

let train = 'passenger';
let travel = (train === 'express') ? "can travel outside the city" :
    (train === 'passenger' )? "can travel within the city in MMTS":
        (train === 'Metro') ? "can travel within the city in local train only on main routes":
        "Invalid train type";

console.log(travel); // can travel within the city in MMTS

let i = 1; 

let r = i++ > 1 ? i++ : ++i; // 1 > 1 ? 2 : 3 = 3
console.log(r, i);// Output: 3, 3   