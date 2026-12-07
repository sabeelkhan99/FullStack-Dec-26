
class BankAccount {
    constructor(initialBalance = 0) {
        this.balance = initialBalance;
    }

    withdraw(amount) {
        if (this.balance < amount) {
            console.log('Insufficient Balance');
            return;
        }

        this.balance = this.balance - amount;
        return
    }
}



const b1 = new BankAccount(100);

console.log(b1.balance);

b1.withdraw(20);

console.log(b1.balance);

