
// 1. default binding
// console.log(this);


// 2. implicit binding
function fun() {
    console.log(this);
}

// window.fun();
// fun();

const user = {
    name: 'Max',
    greet: function () {
        console.log(this);
    }
}

// user.greet();
// ---------------------------

// const car1 = {
//     name: 'BMW',
//     startCar: () => {
//         console.log(this);
//     }
// }

// -----------------------

const car = {
    name: 'BMW',
    demo: function () {
        const startCar = () => {
            console.log(this);
        }
        startCar();
    }

}

// car.demo();

// ----------------------------

const spiderman = {
    name: 'Spiderman',
    sayHello: function () {
        function greet() {
            console.log(this);
        }
        greet();
    }
}

// spiderman.sayHello();

// ------------------------Explicit Binding-----------


// function printBill(customerName, qty) {
//     console.log(`Total bill for ${customerName} for ${this.name} is ${this.price * qty}`);
// }

// const coke = { name: 'coke', price: 50 };
// const pizza = { name: 'Pizza', price: 200 };
// const iphone = { name: 'Iphone 18 pro max', price: 1000 };

// // Customer - Max, puchased - 2 cokes

// // printBill("Max", 2);

// printBill.call(coke, "Ajay", 3);
// printBill.call(pizza, "John", 5);
// printBill.call(iphone, "Shubham", 2);


// function fun(favColor) {
//     console.log(favColor);
//     console.log(this);
// }

// const person = {
//     name: 'Max',
//     age: 21
// }

// // fun();

// fun.call(person, "Blue"); => comma seperated arguments

// --------------------------apply----------


function print(age, message) {
    console.log(this);
    console.log(age);
    console.log(message);
}

// print(21, "Hello👋");

const person = {
    name: 'Vivek',
    favColor: 21
}

const args = [25, "Hello👋"]

print.apply(person, args); // array arguments





