interface Person {
    name: string;
    age: number;
}

interface Employee extends Person {
    department: string;
}

function printEmployee(employee: Employee) {
    console.log(employee.name);
    console.log(employee.age);
    console.log(employee.department);
}


// ----Works-----
const emp: Employee = {
    name: "Umang",
    age: 22,
    department: "Engineering"
};

printEmployee(emp);

// -----Invalid----

const person: Person = {
    name: "Rahul",
    age: 25
};

printEmployee(person);