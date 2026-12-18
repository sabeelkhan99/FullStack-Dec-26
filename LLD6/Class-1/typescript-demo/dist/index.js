"use strict";
// function sum(a: number, b: number): number{
//     return a + b;
// }
Object.defineProperty(exports, "__esModule", { value: true });
// console.log(sum(100, 300));
// console.log(sum(99, 200));
// Primitives---------------
// string, number, boolean, null, undefined, binint, symbol
let num = 100;
console.log(num);
const names = ["Max", "John", "Ajay"];
const personNames = ["Max", "John", "Ajay", "ABC"];
console.log(names);
console.log(personNames);
// -----------Functions---------
function squareRoot(num) {
    return Math.sqrt(num);
}
console.log(squareRoot(100));
const user = {
    id: 1001,
    name: "Max",
    age: 21,
    isAdult: true
};
console.log(user);
const employeeDetail = {
    name: "Max",
    salary: 10000
};
console.log(employeeDetail);
// --------------------Union------
function printRollNo(rollNo) {
    console.log(rollNo);
}
printRollNo(10001);
printRollNo("10005555");
function printCar(car) {
    console.log(car);
}
const bmw = { name: "BMW", price: 1000 };
const racingCar = { topSpeed: 500 };
printCar(bmw);
printCar(racingCar);
const payment = { status: "pending", amount: 99 };
console.log(payment);
const p1 = { name: "Onion Pizza", price: 100 };
const ip1 = { name: 'Tandoori Pizza', price: 100, toppings: 'Tandoori Topping' };
class UpiPayment {
    amount;
    constructor(amount) {
        this.amount = amount;
    }
    pay() {
        console.log('Paying via UPI');
    }
}
class DebitCard {
    pay() {
        console.log("Paying via Debit Card");
    }
}
const upiPayment = new UpiPayment(100);
console.log(upiPayment);
upiPayment.pay();
// ---------------------------------Generics-------------
function print(value) {
    console.log(value);
}
print("Hello");
print(100);
print(true);
// -----------------------------
class ArrayList {
    list;
    constructor(intitalList = []) {
        this.list = [...intitalList];
    }
    add(data) {
        this.list.push(data);
    }
    getAll() {
        return [...this.list];
    }
}
const nums = new ArrayList([1, 2, 3]);
console.log(nums.getAll());
console.log(nums.add(100));
console.log(nums.getAll());
const payments = new ArrayList();
console.log(payments.getAll());
payments.add({ status: "completed", amount: 1000 });
console.log(payments.getAll());
//# sourceMappingURL=index.js.map