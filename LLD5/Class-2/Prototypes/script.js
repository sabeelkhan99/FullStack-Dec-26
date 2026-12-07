// const person = {
//     name: 'Max',
//     age: 21
// }

// const a = Object.create(person);

// a.name = 'Ajay'

// const b = Object.create(a);



// ------------------Quiz 1 Explaination ---------- 

// const room = { price: 200 };
// const deluxe = { price: 350, __proto__: room };

// Object.prototype.price = 450;

// console.log(deluxe.price);

// delete deluxe.price;

// console.log(deluxe.price);

// delete room.price;

// console.log(deluxe.price);

// ---------------------- Constructor Function


// Not recommended
function Car(name, price) {
    this.name = name;
    this.price = price;
}

Car.prototype.displayCarName = function(){
        console.log(`Name of the car is ${this.name}`);
}

const c1 = new Car("BMW", 1000);
const c2 = new Car("BMW", 2000);



// We use this latest syntax instead of traditional constructor functions as above.
class Pizza{
    constructor(name, size) {
        this.name = name;
        this.size = size;
    }

    showPizzaName() {
        console.log(`Name of the pizza is ${this.name}`);
    }
}

const p1 = new Pizza('Farmhouse', 'M');
const p2 = new Pizza("Tandoori Pizza", "S");

// --------------------------------


const bag = { name: "Snack Bag" };
console.log(bag.hasOwnProperty("name")); //true
bag.__proto__ = null;
console.log(bag.hasOwnProperty("name")); // error


// Quiz 2---------------------------

function Rabbit() { }

Rabbit.prototype = { eats: true };

const rabbit = new Rabbit();

Rabbit.prototype = {};

console.log(rabbit.eats);

// Quiz 3 -----------------------

// Please try to understand this as a homework.

function Animal() {}
function Dog() {}
Dog.prototype = Object.create(Animal.prototype);
const dog = new Dog();
console.log(dog instanceof Animal, dog.constructor.name);
