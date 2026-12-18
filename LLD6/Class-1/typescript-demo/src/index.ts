
// function sum(a: number, b: number): number{
//     return a + b;
// }

// console.log(sum(100, 300));

// console.log(sum(99, 200));

// Primitives---------------

// string, number, boolean, null, undefined, binint, symbol

let num: number = 100;
console.log(num);

const names: string[] = ["Max", "John", "Ajay"];

const personNames: Array<string> = ["Max", "John", "Ajay", "ABC"];

console.log(names);
console.log(personNames);

// -----------Functions---------


function squareRoot(num: number): number{
    return Math.sqrt(num);
}

console.log(squareRoot(100));

// -----------Objects----------------------------

type User = {
    readonly id: number,
    name: string,
    age: number,
    isAdult?: boolean
}

const user: User = {
    id: 1001,
    name: "Max",
    age: 21,
    isAdult: true
}

console.log(user);
// user.id = 1005 //not allowed

// -------------------Union & Intersection-------------------

type Person = {
    name: string
}

type Employee = {
    salary: number
}

// --------------------Intersection-----------
type EmployeeDetail = Person & Employee;

const employeeDetail: EmployeeDetail = {
    name: "Max",
    salary: 10000
}

console.log(employeeDetail);


// --------------------Union------

function printRollNo(rollNo: number | string) {
    console.log(rollNo);
}

printRollNo(10001);
printRollNo("10005555");

function printCar(car: Car | RacingCar) {
    console.log(car);
}

type Car = {
    name: string,
    price:number
}

type RacingCar = {
    topSpeed: number
}

const bmw: Car = { name: "BMW", price: 1000 };
const racingCar: RacingCar = { topSpeed: 500 };

printCar(bmw);
printCar(racingCar);

type Payment = {
    status: "pending" | "completed" | "failed",
    amount: number
}


const payment: Payment = { status: "pending", amount: 99 };

console.log(payment);

// ---------------------------------- interface----------------

interface Pizza{
    name: string,
    price: number
}

interface IndianPizza extends Pizza{
    toppings: string
}

const p1: Pizza = { name: "Onion Pizza", price: 100 };

const ip1: IndianPizza = { name: 'Tandoori Pizza', price: 100, toppings: 'Tandoori Topping' };

// console.log(ip1);

interface IPayment{
    pay(): void
}

class UpiPayment implements IPayment{
    private amount: number;
    
    constructor(amount: number) {
        this.amount = amount;
    }

    pay() {
        console.log('Paying via UPI');
    }
}

class DebitCard implements IPayment{
    pay() {
        console.log("Paying via Debit Card");
    }
}

const upiPayment: UpiPayment = new UpiPayment(100);

console.log(upiPayment)

upiPayment.pay();


// ---------------------------------Generics-------------


function print<T>(value: T) {
    console.log(value);
}


print("Hello");
print(100);
print(true);

// -----------------------------

class ArrayList<T>{
    private list: T[];
    constructor(intitalList: T[]=[]) {
        this.list = [...intitalList];
    }

    public add(data: T): void {
        this.list.push(data);
    }

    public getAll() {
        return [...this.list];
    }
}

const nums = new ArrayList<number>([1, 2, 3]);

console.log(nums.getAll());
console.log(nums.add(100));
console.log(nums.getAll());

const payments = new ArrayList<Payment>();
console.log(payments.getAll());

payments.add({ status: "completed", amount: 1000 });

console.log(payments.getAll());








