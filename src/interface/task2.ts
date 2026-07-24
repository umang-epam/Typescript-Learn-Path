interface Flyable {
    fly(): void;
}

interface Swimmable {
    swim(): void;
}

// ------Works------
class Duck implements Flyable, Swimmable {

    fly(): void {
        console.log("Flying...");
    }

    swim(): void {
        console.log("Swimming...");
    }
}

// ----GIves Error----
class Duck implements Flyable, Swimmable {

    fly(): void {
        console.log("Flying...");
    }
}