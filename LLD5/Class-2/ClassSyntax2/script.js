class Pizza{

    // this belongs to the class, not any instance
    static totalPizzasSold = 0;

    constructor(name) {
        // instance property - it belongs to individual object.
        this.name = name;
        Pizza.totalPizzasSold++
    }

    // instance methods
    displayName() {
        return this.name;
    }

    static showTotalPizzaSoldCount() {
        // in the static method this keyword points to the class it self, since static methods are called on class only.
        return this.totalPizzasSold;
    }

}

const p1 = new Pizza("farmhouse");
const p2 = new Pizza("onion capsicum");
const p3 = new Pizza("margreta");

