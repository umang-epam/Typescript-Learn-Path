// ------Method 1----   
interface UserInterface {
    name: string;
    age: number;
}

// ----Method 2----
type UserType = {
    name: string;
    age: number;
};

// ---------Method 3-----
type Name = {
    name: string;
};

type Age = {
    age: number;
};

type UserIntersection = Name & Age;




//Usage
const user1: UserInterface = {
    name: "Umang",
    age: 22
};

const user2: UserType = {
    name: "Rahul",
    age: 25
};

const user3: UserIntersection = {
    name: "Aman",
    age: 30
};

printUser(user1);

printUser(user2);

printUser(user3);