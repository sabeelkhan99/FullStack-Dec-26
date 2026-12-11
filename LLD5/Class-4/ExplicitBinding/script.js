// Q1.-------

// console.log(this);

// const user = {
//   name: "Rahul",
//   greet: () => {
//     console.log(this.name);
//   }
// };

// user.greet();

// Q2. -----------

// const user = {
//   name: "Rahul",
//   greet: function () {
//     console.log(this.name);
//   }
// };

// const greet = user.greet;

// greet();

// Q3.-------

// const user = {
//     name: "Rahul",

//     greet: function () {
//         console.log(this.name); 
//     },

//     greetArrow: () => {
//         console.log(this.name);
//     }
// };

// user.greet.call({ name: "Amit" }); //Amit
// user.greetArrow.call({ name: "Amit" }); //""


// --------------------bind-----------------

const account = {
    name: "Rahul",
    orders: 0,
    incrementOrders: function () {
        this.orders++; 
        console.log(this.orders);
    }
}


// account.incrementOrders();

// const fn = account.incrementOrders.bind(account);

// fn.call(account);

// setTimeout(fn, 1000);

// function fun() {
//     console.log('Inside fun');
// }

// setTimeout(fun, 1000);


function greet(msg) {
    console.log(this);
}

// const person = { name: 'Max', age: 21 };


// greet.call(person, "Hello");

// const f = greet.bind(person);


// 1000..lines of code
// f()