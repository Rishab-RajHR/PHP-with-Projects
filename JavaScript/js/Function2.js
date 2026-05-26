// Function as arguments

// Function can be passed as an argument
// Function passed to a function is called 'callback'

let multipy = function (x, y) {
    let p = x * y;
    return p;
};

let add = function (x, y) {
    let s = x + y;
    return s;
};

let a = 5, b = 20;

function action (x, y, z) {
    let r  = z (x, y);
    return r;
}

let r = action(a, b, add);
document.write(r)



// Arrow function is an alernate way to define a function

// General 
function multiply1(x, y){
    let p = x*y;
    return p;
}


// Anonymous function
let multiply2 = function(x,y){
    let p = x*y;
    return p;
}

// Arrow function
let multiply3 = (x,y)=>{
    let p = x*y;
    return p;
}



// It can have alphanumeric characters or hyphen or underscore.
     let multipl4 = (x,y)=>x*y;


// Function has only one argument.
   let multiply5 = x => x*x;