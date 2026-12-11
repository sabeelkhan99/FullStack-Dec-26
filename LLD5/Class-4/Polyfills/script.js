// Write polyfill for indexOf
// 1. it returns the index of array if element is found
// 2. returns -1 if element is not found  

// const nums = [1, 20, 2, 40, 51, 63];

// Array.prototype.myIndexOf = function (searchElement) {
//     const arr = this;
//     for (let i = 0; i < arr.length; i++){
//         if (arr[i] === searchElement) {
//             return i;
//         }
//     }
//     return -1
// }
// // console.log(nums.indexOf(51));
// console.log(nums.myIndexOf(63));

// -----------------------------------HOF--------

// function fun(func) {
//     func();
// }

// function greet() {
//     console.log("Hello from greet function");
// }

// fun(greet);


// function sayHello(name) {
//     return function (message) {
//         console.log(`${message} from ${name}`);
//     }
// }


// const f = sayHello("Max") //---HOF

// console.log(f("Hello Hello!"));

// fun function is HOF, 
// func - callback function - Function which is passed as an argument and called by outfunction internall is called callback function - e.g greet fuunction


// -------------------map method-------------

// const nums = [1, 2, 3, 4, 5, 6, 7];

// // const res = [1, 4, 9, 16, 25, 36, 49];

// // [1, 4, 9, 16, 25, 36, 49]

// function square(num) {
//     return num * num;
// }

// function squareRoot(num) {
//     return Math.sqrt(num);
// }

// const res = nums.map(square);
// const squareRootOfNums = nums.map(squareRoot);
// const cubeOfNums = nums.map((num) => num ** 3); //Arrow function implicit return
// console.log(res);
// console.log(squareRootOfNums);
// console.log(cubeOfNums);


// ------------------------- Polyfill map----------

const nums = [1, 2, 3, 4, 5, 6, 7];

function doubleNum(num) {
    return 2 * num;
}

function tripleNum(num) {
    return 3 * num;
}

Array.prototype.myMap = function (callbackFn) {
    const arr = this;
    const res = [];
    for (let element of arr) {
        res.push(callbackFn(element));
    }
    return res;
}

const doubleOfNums = nums.myMap(doubleNum);
const tripleOfNums = nums.myMap(tripleNum);

const cubeRootOfNums = nums.myMap((num) => Math.cbrt(num));

// console.log(doubleOfNums);
// console.log(tripleOfNums);
// console.log(cubeRootOfNums);


// const doubled = [1, 2, 3].map((n) => {
//     n * 2;
// });
// console.log(doubled);

// -----------------------------Polyfill for filter------------------

const list = [1, 2, 3, 40, 50, 31, 21, 70, 100, 81];

function isEven(num) {
    return num % 2 === 0;
}

function isOdd(num) {
    return num % 2 !== 0;
}

// [2, 40, 50, 70, 100]

const evenNums = list.filter(isEven);
const oddNums = list.filter(isOdd);
// console.log(evenNums);
// console.log(oddNums);

// filter polyfill

Array.prototype.myFilter = function(callbackFn) {
    const res = [];
    const arr = this;
    for (let element of arr) {
        if (callbackFn(element)) {
            res.push(element);
        }
    }
    return res;
}


console.log(list.myFilter(isEven));
console.log(list.myFilter(isOdd));








