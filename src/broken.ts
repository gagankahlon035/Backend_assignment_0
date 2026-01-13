const unusedVariable = 42;

export function greet(name) {
    const message = "Hello, " + name;
    console.log(message);
    return message;
}

class Greeter {
    message;
    constructor(msg) {
        this.message = msg;
    }
}
