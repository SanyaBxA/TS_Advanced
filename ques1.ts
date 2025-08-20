type User={
    firstName: string;
    lastName: string;
};

function greetUserr(user: User): string{
    return `Hello, ${user.firstName} ${user.lastName}!`;
}

const userr: User = { firstName: "Sara", lastName: "Ali" };

const greett=greetUserr(userr);
console.log(greet);

console.log("hello");