class Vehicle {
    protected speed: number;

    constructor(speed: number) {
        this.speed = speed;
    }
}

class Car extends Vehicle {
    constructor(speed: number) {
        super(speed);
    }

    showSpeed() {
        console.log(`Speed: ${this.speed} km/h`);
    }
}

const car = new Car(120);

car.showSpeed();

//  Compile Error
console.log(car.speed);