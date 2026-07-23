function greet(name: string, greeting?: string): string {
    const message = greeting ?? "Hello";

    return `${message}, ${name}`;
}

console.log(greet("Umang"));

console.log(greet("Umang", "Good Morning"));