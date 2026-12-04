

const person = {
    name: 'Max',
    age: 21
}

const b = {
    m: 10,
    n: true
}

function fun(name, age) {
    console.log(this);
}

// fun();

// fun.call(person, "Max", 20)

fun.call(b, "John", 30);