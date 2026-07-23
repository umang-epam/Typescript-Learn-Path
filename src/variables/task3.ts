function maybeGetValue(): string | null {
    return Math.random() > 0.5 ? "hello" : null;
}


let value: string | null = maybeGetValue();

if (value !== null) {
    console.log(value.toUpperCase()); // 
}

console.log(value.toUpperCase()); // Wrong