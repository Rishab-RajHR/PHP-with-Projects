// let dog = new Object();

// dog.breed: "Golden retriever";
// dog.height: '4ft';
// dog.age: 2;
// display.function() {
//      document.write(this.breed + this.height + this.age);  
// };


// Function Object

let car1 = new Object();
car1.make = 'Hyundai';
car1.model = 'i20';
car1.year = 2024;
car1.display = function () {
    document.write(this.make + this.model + this.year);  
};
let car2 = new Object();
car2.make = 'Honda';
car2.model = 'City';
car2.year = 2005;
car2.display = function () {
    document.write(this.make + this.model + this.year);  
};
let car3 = new Object();
car3.make = 'Tata';
car3.model = 'Nano';
car3.year = 2012;
car3.display = function () {
    document.write(this.make + this.model + this.year);  
};



function Car(make, model, year) {
    this.make = make;
    this.model = model;
    this.year = year;
    this.display = function() {
        document.write(this.make + this.head + this.year);
    };
}

let car1 = new Car("Hyundai", "i20", 2014);
let car2 = new Car("Honda", "City", 2005);
let car3 = new Car("Tata", "Nano", 2012);

document.write(car1.make);
document.write(car1.model);
document.write(car1.year);