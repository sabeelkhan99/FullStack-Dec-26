// function Animal() {}

// function Dog() { }

// Dog.prototype = Object.create(Animal.prototype);

// const dog = new Dog();

// console.log(dog instanceof Animal, dog.constructor.name);


// 1. 


// function Animal() {}
// function Dog() {}

// Dog.prototype = Object.create(Animal.prototype);

// const dog = new Dog();

// console.log(dog instanceof Dog);
// console.log(dog instanceof Animal);
// console.log(dog.constructor === Dog);

// 2. 

function Animal() { }

Animal.prototype.eat = function () {
    return "Eating";
};

const dog = new Animal();

Animal.prototype = {
    bark() {
        return "Barking";
    }
};

console.log(dog.eat());
console.log(dog.bark);
console.log(dog.constructor.name);