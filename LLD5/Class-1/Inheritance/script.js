"use strict"

class Car{
    #mileage;
    constructor(name, price) {
        // public property
        this.name = name;
        this.price = price;

        // private property
        this.#mileage = 50;
    }

    showCar() {
        console.log(this.name, this.price);
    }

    #someMethod() {
        console.log('This is a private method')
    }
}

class RacingCar extends Car{
    constructor(name, price, topSpeed) {
        super(name, price);
        this.topSpeed = topSpeed;
    }
}

const c1 = new Car("BMW", 10000);

const r1 = new RacingCar("Ferrari", 999999, 500);


// console.log(c1.#mileage);
// console.log(c1.#someMethod)


class Room {
    price() {
        return 200;
    }
    label() {
        return `₹${this.price()}`;
    }
}
class DeluxeRoom extends Room {
    price() {
        return super.price() + 150;
    }
}
console.log(new DeluxeRoom().label());


class Wallet {
    #balance = 100;
    get balance() {
        return this.#balance;
    }
}
const wallet = new Wallet();
wallet.balance = 5000;
console.log(wallet.balance);