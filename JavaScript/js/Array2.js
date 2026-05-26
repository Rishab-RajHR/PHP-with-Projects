// foreach() => It is used as a loop but not a loop. It is a function/ method used to iterate through arrays.

"use strict";

const arr = [2, 4, 6, 8, 10];
arr.forEach(function(element) {
    document.write(element + " ");
});


// Another method of using forEach()

"use strict";

const arr1 = [2, 4, 6, 8, 10];
let printElement = function(element) {
    document.write(element + " ");
};
arr1.forEach(printElement);



// map() => It is specific to array objects. It runs on an array and creates a new array.

"use strict";

let numbers = [1, 2, 3, 4, 5];
let squares = numbers.map(x => x * x);

squares.forEach(function(element) {
    document.write(element + " ");
});



// filter() => It is used to create filter on the elements of an array based on the condition provided by the function.  It creates a new array and assigns the returned elements by the filter() to this array.

"use strict";

let numbers2 = [1, 2, 3, 4, 5];
let even_numbers = numbers2.filter(x =>x * x % 2 == 0);

even_numbers.forEach(function(element) {
    document.write(element + " ");
});