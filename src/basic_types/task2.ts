function parse(input: unknown) {
    // input.toUpperCase(); //Error

    if (typeof input === "string") {
        console.log(input.toUpperCase());
    }

    if (typeof input === "number") {
        console.log(input.toFixed(2));
    }
}

parse("hello");
parse(123.456);
parse(true);