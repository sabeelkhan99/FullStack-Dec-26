
// Bad way
// class Order{
//     #items;
//     constructor(items) {
//         this.#items = items;
//     }

//     get getItems() {
//         return this.#items;
//     }

//     addItem(newItem) {
//         this.#items.push(newItem);
//     }
// }

// const initialItems = ["coke", "pizza", "french fries"];

// const order = new Order(initialItems);

// order.addItem("pepsi");

// initialItems.push("ABC", "DEF", "XYZ");

// const itemsRef = order.getItems;

// itemsRef.push("GHI", "MNO");

// console.log(order);

// -------------------------------------- Defensive Copies: Better way ----------------------

class Order{
    #items;
    constructor(items) {
        this.#items = [...items];
    }

    get getItems() {
        return [...this.#items]
    }

    addItem(newItem) {
        this.#items.push(newItem);
    }
}

const initialList = ["coke", "pepsi", "pizza"];

const order = new Order(initialList);

initialList.push("ABC", "DEF");

console.log(order);



