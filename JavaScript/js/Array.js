// Array is a special type of variable that can store multiple values, provided they are of the same type.
// let array_name = [item1,item2,..];

"use strict";

let modules = ["HTML", "CSS", "PHP", "JavaScript"];
for(let element of modules) {
    document.write(element + " ");
}
modules[0];
modules[1];


// Array using objects

let modules1 = new Array("HTML", "CSS", "PHP", "JavaScript");
    document.write(modules1[0]);


// Array Methods
// push() => adds the element at the end.

let modules2 = new Array("HTML", "CSS", "PHP", "JavaScript");
   modules2.push("LARAVEL");

// pop() => remove from the end of the array
let modules3 = new Array("HTML", "CSS", "PHP", "JavaScript");
   let module4 = modules3.pop();


// for-of loop is used for arrays . It iterates through all the elements of an array.
let modules8 = ["HTML", "CSS", "PHP", "JavaScript"];
for(let element of modules8) {
    document.write(element + " ");
}