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

function Timer(
    target: any,
    propertyKey: string,
    descriptor: PropertyDescriptor
) {
    const original = descriptor.value;

    descriptor.value = function (...args: any[]) {

        const start = Date.now();

        const result = original.apply(this, args);

        const end = Date.now();

        console.log(
            `${propertyKey} took ${end - start} ms`
        );

        return result;
    };

    return descriptor;
}
class Worker {

    @Log
    @Timer
    calculate() {

        let sum = 0;

        for (let i = 0; i < 1000000; i++) {
            sum += i;
        }

        console.log(sum);
    }
}