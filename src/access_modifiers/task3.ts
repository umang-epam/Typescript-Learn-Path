class Config {
    constructor(
        public readonly name: string,
        private value: string
    ) {}

    getValue(): string {
        return this.value;
    }
}

const config = new Config("API_URL", "https://example.com");

console.log(config.name);

console.log(config.getValue());

//  Error 1
config.name = "DATABASE_URL";

//  Error 2
console.log(config.value);