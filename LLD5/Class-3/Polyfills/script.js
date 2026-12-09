
// function myIncludes(arr, element) {
//     for (let item of arr) {
//         if (item === element) {
//             return true;
//         }
//     }
//     return false;
// }

if (!Array.prototype.includes) {
    Array.prototype.includes = function myIncludes(element) {
        const arr = this;
        for (let item of arr) {
            if (item === element) {
                return true;
            }
        }
        return false;
    }
}

const arr = [1, 2, 3, 4, 5];

console.log(arr.includes(200));
console.log(arr.includes(2));




