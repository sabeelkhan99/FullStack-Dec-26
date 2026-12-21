
// ------------------------------Narrowing-----------------
function printRollNo(num: string | number): void{
    // here we are doing narrowing i.e moving from wider types(string or number) to string only
    if (typeof num === 'string') {
        console.log(num.toUpperCase());
    } else {
        let sum = 0;
        sum = sum + num;
          console.log('Its a number and sum is '+sum);   
    }
}

printRollNo("ROL10001");
printRollNo(10005);

// ------------------------Declaration Merging in interfaces---------

interface Payment{
    status: "success" | "failed" | "pending",
    amount: number
}

interface Payment{
    method: string
}

const p1: Payment = {
    status: "success",
    amount: 1000,
    method: "card"
}

console.log(p1);