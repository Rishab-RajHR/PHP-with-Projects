// Object is a data type .
// It is a collection of varaibles.


// Dot(.) operator is used to access the property or method of an object.


let dog = {
    breed: 'Golden retriever',
    height: '4ft',
    age: 2,
    display: function() {
         document.write(this.breed + this.height + this.age);
    }
};

// Dot(.) operator helps to assign a new value to an existing property. 
document.write(dog.breed);
document.write(dog.height);
document.write(dog.age);

// Define a new property.
dog.weight = "32kg";
document.write(dog.weight);


// Square[] brackets => It is used to access the properties of an object.
document.write(dog['breed']);
document.write(dog['height']);
document.write(dog['age']);


// Square[] helps us to edit an existing property.
// dog['breed'] = 'Dalmatian';
// It helps us to define a new property.
// dog['color']='white with black spots';