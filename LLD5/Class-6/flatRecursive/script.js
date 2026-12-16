
const nums = [1, 2, 3, 4, 5, [6, [8, [100, 200]]], 9, 7]


// res = [1, 2, 3, 4, 5, [6, [8, [100, 200]]], 9, 7]

// res = [1, 2, 3, 4, 5, 6, 8, 9, 7]

// const temp = [5, [6, [8]], 9];
// console.log(...temp)

function myFlatRecursive(arr, depth=1) {
    const res = [];
    for (let el of arr) {
        if (Array.isArray(el) && depth > 0) {
            res.push(...myFlatRecursive(el, depth-1));
        } else {
            res.push(el);
        }
    }
    return res;
}

const res = myFlatRecursive(nums, 3);
console.log(res);
