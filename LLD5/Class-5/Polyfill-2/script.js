
// call method 

function fun(x, y) {
    console.log(x);
    console.log(y);
    console.log(this);
}

function sum(x, y, z) {
    console.log(this);
    return x + y + z;
}

const person = {
    name: 'Max',
    favColor: 'Blue',
    isAdult: true
}

// const res = fun.call(person, 10, 20);
// sum.call(person, 10, 20, 30);

// polyfill for call method

Function.prototype.myCall = function (thisContext, ...args) {
    const __fn__ = this; //this is your fun function
    // create new property inside the object(thisContext) and place fun function inside it temporarily.
    thisContext.__fn__ = __fn__

    // call the function such the this keyword 
    const res = thisContext.__fn__(...args);

    delete thisContext.__fn__;
    return res;
}

// fun.myCall(person, 1, 2, 3);
// fun.myCall(person, 1, 2, 3, 4, 5);

// ------------------------- apply -----------------------

// fun.apply(person, [100, 200]);

// polyfill for apply

Function.prototype.myApply = function (thisContext, args) {
    const __fn__ = this; // fun function
    thisContext.__fn__ = __fn__;
    const res = thisContext.__fn__(...args);
    delete thisContext.__fn__;
    return res;
}

Function.prototype.myApplyV2 = function (thisContext, args) {
    return this.myCall(thisContext, ...args);
}

// fun.myApply(person, [100, 200]);

// const sumRes = sum.myApply(person, [500, 1000, 1500]);
// const sumRes = sum.myApplyV2(person, [500, 1000, 1500]);
// console.log(sumRes);


// --------------------bind------------------------

const f = sum.bind(person);

// const sumRes = f(1, 2, 3);

// console.log(sumRes);


// -------------------polyfill-----------------

Function.prototype.myBind = function (thisContext) {
    const __fn__ = this;
    return function (...args) {
        thisContext.__fn__ = __fn__;
        const res = thisContext.__fn__(...args);
        delete thisContext.__fn__;
        return res;
    }
}

const func = sum.myBind(person);

// const sumFromMyBind = func(1, 2, 3)
// console.log(sumFromMyBind);

// --------------------------- flat ------------

// const nums = [1, 2, 3, 4, [5, [6, [8]], 9], 7];

// // res = [1, 2, 3, 4, 5, 6, 7]

// Array.prototype.myFlat = function () {
//     const res = [];
//     const arr = this;
//     for (let el of arr) {
//         if (Array.isArray(el)) {
//             res.push(...el);
//         } else {
//             res.push(el);
//         }
//     }
//     return res;
// }

// const res = nums.myFlat();
// console.log(res);

// ---------------------------reduce --------------------

const nums = [1, 2, 3, 4, "hello", 5, 6, 7, 8, 9, 10];

// acc = 55
const sumOfNums = nums.reduce((acc, currVal) => {
     if (!Number.isInteger(currVal)) {
        return acc;
    }
    return acc + currVal;
}, 0);


// console.log(sumOfNums);

Array.prototype.myReduce = function (callbackFn, intialVal) {
    const arr = this;
    let acc = intialVal ? intialVal : arr[0];
    const startIndex = intialVal ? 0 : 1;
    for (let i = startIndex; i < arr.length; i++) {
        const currVal = arr[i];
        acc = callbackFn(acc, currVal);
    }
    return acc;
}

const sumOfNums2 = nums.myReduce(function (acc, curr) {
    if (!Number.isInteger(curr)) {
        return acc;
    }
    return acc + curr;
}, 0);

console.log(sumOfNums2);





