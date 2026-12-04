
class Car{
    constructor(name, price) {
        this.name = name;
        this.price = price;
    }
}


const c1 = new Car("Audi", 10000);
const c2 = new Car("Ferrari", 200);

console.log(c1.name);
console.log(c1.price);

console.log(c2.name);
console.log(c2.price);

class Pizza{
    constructor(name, price, size, toppings) {
        this.name = name;
        this.price = price;
        this.size = size;
        this.toppings = toppings;
    }

    showPizza() {
        console.log("----------");
        console.log(this.name);
        console.log(this.price);
        console.log(this.size);
        console.log(this.toppings);
        console.log("----------");
    }

    // Getters are used to read the properties

    get getPrice() {
        if (this.price >= 10000) {
            throw new Error('Price beyond range cant be read');
        }
        return this.price;
    }

    get getToppings() {
        return this.getToppings;
    }

    get getName() {
        return this.name;
    }


    // Setters are used to set or update the properties.
    set setPrice(newPrice) {
        if (newPrice < 0) {
            this.price = 0;
            return;
        }
        this.price = newPrice;
    }
}

const p1 = new Pizza("Farmhouse", 1000, "M", "Cheese Burst");
const p2 = new Pizza("Onion Pizza", 1500, "L", "Cheese Burst");

console.log(p1);


class Cart {
    items = 1;
    addItem() {
        this.items++;
    }
}
const a = new Cart(); // {items: 3, addItem: function...}
const b = new Cart(); // {items: 1, addItem: function...}
a.addItem();
a.addItem();
console.log(a.items, b.items); //3 1

