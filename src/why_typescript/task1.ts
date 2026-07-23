// function getLength(value) {
//     return value.length;
// }

// console.log(getLength("Hello")); // 5

// console.log(getLength(10));

// ------------TypeScript----------

function getLength(value: string) {
    return value.length;
}

console.log(getLength("Hello"));

// console.log(getLength(10).toString()); //Error
console.log(getLength(10)); //no error but returns undefined