

const c1 = {
    name: 'BMW',
    price: 1000,

    showDetails: function() {
        console.log(this.name, this.price);
    }
}

const c2 = {
    name: 'Ferrari',
    price: 2000
}

const c3 = {
    name: 'Scorpio',
    price: 3000
}

// Constructor Function

// Plain function
function fun(a,b) {
    return a + b;
}

// constructor
function Car(name, price) {
    // in this function for now this keyword points to the window object.
    /*
        this -> {
            name: "BMW",
            price: 1000
        }
    */
    
    /*
    this -> {
        name: 'Audi',
        price: 10000,
        printDetails: function ....
    }
    */
    this.name = name;
    this.price = price;

    this.printDetails = function () {
        console.log("------------");
        console.log(this.name, this.price);
        console.log("-------------");
    }
}

function RacingCar(name, price, topSpeed) {
    // this-> {}
    Car.call(this, name, price);
    this.topSpeed = topSpeed;
}
// Constructor function borrowing

const r1 = new RacingCar("Audi", 10000, 500);

console.log(r1);

// const c4 = new Car("BWM", 1000);
// const c5 = new Car("Ferrari", 2000);
// const c6 = new Car("Audi", 4000);
// const c7 = new Car("Safari", 5000);



// console.log(c4);

