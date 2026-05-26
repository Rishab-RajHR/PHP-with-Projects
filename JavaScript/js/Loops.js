// while, do-whie, for

// while loop
"use strict";

let n = 1;
while(n <= 10) {
    document.write(n*2);
    n++;
}


// do-while => The condition is checked at the exit point instead of the entry point. The code block is still executed even if the condition fails for the very first time.

"use strict";

let m = 1;
do {
   document.write(m*2);
   m++;
}while(n <= 10);



// for-of  loop => used for arrays
"use strict";

const arr = [2,4,6,8,10];
for(let element of arr) {
    document.write(element);
}



// for-in loop => used for javascript objects
"use strict";

const obj = {George:2001,Barack:2009,Donald:2017};
for(let name in obj){
    document.write(name + "got elected in" + obj[name]);
}



// foreach is used as loop but not a loop.
// It is a function.
// It is used to iterate through arrays.
"use strict";

const arr1 = [2,4,6,8,10];
arr.forEach(function(element){
     document.write(element+" ");
});
