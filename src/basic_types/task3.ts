type ID = string | number;

function formatId(id: ID): string {
    if (typeof id === "string") {
        return id.toUpperCase();
    }

    return id.toString();
}

console.log(formatId("emp101"));
console.log(formatId(101));

// ❌ Error
console.log(formatId(true));