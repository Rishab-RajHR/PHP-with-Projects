"use strict";

function calculateSum (...args) {
     let sum = 0;
     args.forEach(function(element) {
          sum += element;
     });
     return sum;
}

let s = calculateSum (3, 5, 7, 9);
document.write (s + " ");

s = calculateSum (3, 5, 7, 9, 11);
document.write (s + " ");



// With the argument 
"use strict";

function calculateSum (a, b, ...args) {
     let sum = a + b;
     args.forEach(function(element) {
          sum += element;
     });
     return sum;
}

let s1 = calculateSum (3, 5, 7, 9);
document.write (s1 + " ");

s2 = calculateSum (3, 5, 7, 9, 11);
document.write (s2 + " ");




// Spread Operator => It spreads or expands a variable into more than one.  Also, it spreads an array into its elements. It is denoted by threee dots(...) before a variable name.

"use strict";

let odd = [1, 3, 5, 7, 9];
let even = [2, 4, 6, 8, 10];

let numbers = [...odd, ...even];
numbers.forEach(function(element) {
    document.write(element + " ");
});