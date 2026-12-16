"use strict"

// for all primitives - Number, String, Boolean, undefined, null, etc.

// let num = 100;

// let copyNum = num;

// copyNum = copyNum + 1;

// console.log(copyNum);
// console.log(num);

// ------------------------------Reference Type

// const colors = ["red", "blue", "orange", "green"];

// const colorsCopy = colors;


function addItem(order, newItem) {
    order.items.push(newItem);
}

function clearOrder(order) {
    // order = { items: [] };
    order.items = [];
}

const order =  {
    items: ["coke", "pizza", "french fries"]
}

// console.log(order); //3
// addItem(order, "pepsi");
// console.log(order); // 4

// clearOrder(order);
// console.log(order);

const dexter = {
    name: "dexter",
    rating: 8.8,
    cast: ["Michael C Hall", "Jennifer Carpenter", "Julie Benz"],
    director: {
        name: "XYZ",
        address: "Some address...."
    },
    printShowName: function () {
        console.log(this.name);
    }
}


// Two ways to copy the object
// 1. spread operator - shallow copies
const dexterCopy1 = { ...dexter };
// console.log(dexter === dexterCopy1);
// console.log(dexter.cast === dexterCopy1.cast);

dexterCopy1.cast.push("James Remar");

dexterCopy1.rating = 9.9;

// 2. Another way to copy the objects/arrays - It also create shallow copies
const dexterCopy2 = Object.assign({}, dexter);


// How do we create deep copies --------------

// const deepDexterCopy = JSON.parse(JSON.stringify(dexter));

// try {
//     const deepStructuredClone = structuredClone(dexter);
//     console.log(deepStructuredClone);
// }
// catch (err) {
//     console.log('Few properties have been dropped', err);
// }


// Own implementation for deep clone

/*

const dexter = {
    name: "dexter",
    rating: 8.8,
    cast: ["Michael C Hall", "Jennifer Carpenter", "Julie Benz"],
    director: {
        name: "XYZ",
        address: "Some address...."
    },
    printShowName: function () {
        console.log(this.name);
    }
}

*/

function deepClone(obj) {
    // first condition to handler primitives
    if (obj === null || typeof obj !== 'object') {
        return obj;
    }

    // when object passed is array
    if (Array.isArray(obj)) {
        return obj.map((item) => deepClone(item));
    }

    const copy = {}

    for (let key of Object.keys(obj)) {
        copy[key] = deepClone(obj[key]);
    }
    return copy;
}

const deepCloneDexter = deepClone(dexter);

// ------------------------------------------Freezing the objects-------------------


/*

const dexter = {
    name: "dexter",
    rating: 8.8,
    cast: ["Michael C Hall", "Jennifer Carpenter", "Julie Benz"],
    director: {
        name: "XYZ",
        address: "Some address...."
    },
    printShowName: function () {
        console.log(this.name);
    }
}

const dexter = {
    name: "dexter",
    rating: 8.8,
    cast: ["Michael C Hall", "Jennifer Carpenter", "Julie Benz"],
    director: {
        name: "XYZ",
        address: "Some address...."
    },
    printShowName: function () {
        console.log(this.name);
    }
}

*/




Object.freeze(dexter); //it does shallow freeze

// dexter.rating = 8.5;
// dexter.cast = [];
dexter.cast.push("ABC");

// console.log(dexter);






















