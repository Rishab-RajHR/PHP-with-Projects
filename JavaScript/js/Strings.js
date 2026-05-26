// String is a text or a string of characters.
// Example: 123456, abcdef, abc123, etc.
// They are always enclosed within qoutes ("").


let s = "Hello \"World\"!";

document.write(s);



// Concatenation => It means to link or join together. '+' to concatenate strings.

"use strict";
let a = "India won";
let b = " the match.";
let c = a + b;

document.write(c)


// Template Literals => It is a string enclosed by a backtick(`). It allows us to print a variable within a string.
"use strict";

let name = "Alex";
let s2 = `Hello ${name}!`;

document.write(s2);




// String as objects
// let str = new String("Hello World!"); 
// Length property => It tells the length of the string

let s3 = "Hello World!";

document.write(s3.length);