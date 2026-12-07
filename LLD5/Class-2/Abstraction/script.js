

class CoffeeMachine{

    makeCoffee() {
        this.#boilWater();
        this.#brewCoffee();
        this.#pourMilk();
        this.#pourIntoTheCup();
    }

    #boilWater() {
        console.log('boiling water');
    }

    #brewCoffee() {
        console.log('brewwing coffee');
    }

    #pourMilk() {
        console.log('Adding milk');
    }

    #pourIntoTheCup() {
        console.log('Pouring the hot coffee into the mug!');
    }
}

const machine = new CoffeeMachine();

machine.makeCoffee();