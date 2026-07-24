function Log(
    target: any,
    propertyKey: string,
    descriptor: PropertyDescriptor
) {
    const originalMethod = descriptor.value;

    descriptor.value = function (...args: any[]) {
        console.log(`Calling ${propertyKey}`);
        console.log("Arguments:", args);

        return originalMethod.apply(this, args);
    };

    return descriptor;
}


class Calculator {

    @Log
    add(a: number, b: number) {
        console.log(a + b);
    }
}

const calc = new Calculator();

calc.add(10, 20);