// 5. Task Processor with Function Type and Union
// Assignment:
// Define union types for tasks
// Type the tasks array and the function arguments/return
var tasks = [
    { type: "email", address: "test@test.com" },
    { type: "log", message: "User logged in" }
];
// APPROACH 2: USING function overloading -
// function processTask(task:Email): string;
// function processTask(task:Log): string;
function processTask(task) {
    if (task.type === "email") { //type narrowing
        // send email
        return "Sent email to ".concat(task.address);
    }
    else if (task.type === "log") {
        // log message
        return "Log: ".concat(task.message);
    }
}
for (var _i = 0, tasks_1 = tasks; _i < tasks_1.length; _i++) {
    var task = tasks_1[_i];
    var res = processTask(task);
    console.log(res);
}
