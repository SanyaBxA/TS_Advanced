// 1. Greet Function with User Object
// Assignment: Add types to user and the function
function greetUser(user) {
    return "Hello, ".concat(user.firstName, " ").concat(user.lastName, "!");
}
var user = { firstName: "Sara", lastName: "Ali" };
var greet = greetUser(user);
console.log(greet);
console.log("hello");
