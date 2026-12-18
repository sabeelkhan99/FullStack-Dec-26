"use strict"

const person = {
    name: 'Max',
    age: 21,
    favColors: ['blue', 'green', 'orange'],
    address: {
        state: "Delhi",
        country: "India",
        city: {
            name: "South Delhi",
            zipCode: 1100256
        }
    }
}


// Object.freeze(person);

function deepFreeze(obj) {
    for (let key of Object.keys(obj)) {
        const value = obj[key];
        if (value !== null && typeof value === 'object') {
            deepFreeze(value);
        }
    }
    Object.freeze(obj);
}

// deepFreeze(person);

// ---------------------Truthy vs Falsy Values--------

// Falsy value - 0, false, "", NaN, null, undefined

// let num = 0;

// if (num) {
//     console.log('truthy value')
// } else {
//     console.log('falsy value');
// }