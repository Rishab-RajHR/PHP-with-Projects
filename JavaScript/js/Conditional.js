// if , if else ,  if-elseif-else , switch

// if
"use strict";
let a  = 10;
if (a % 2 == 0) {
    document.write("It's an even number");
}
document.write("Thank You!");


// if-else
"use strict";
let b  = 10;
if (b % 2 == 0) {
    document.write("It's an even number");
} else {
    document.write("It's an odd nnumber");
}
document.write("Thank You!");


// if elseif else
"use strict";
let c  = 10;
if (c % 2 == 0) {
    document.write("It's an even number");
} else if (c % 2 != 0){
    document.write("It's an odd nnumber");
}



// switch
"use strict";

let k = 20;
let l = 10;

let operator = "*";
switch(operator) {
  case "+":
      document.write(k + l);
      break;
  case "-":
      document.write(k - l);
      break;
  case "*":
      document.write(k * l);
      break;
  case "/":
      document.write(k / l);
      break;
   default:
      document.write("This operation is not yet supported.");
}