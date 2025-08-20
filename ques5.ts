// 5. Task Processor with Function Type and Union
// Assignment:
// Define union types for tasks
// Type the tasks array and the function arguments/return


type Email= {
    type: "email";
    address: string;
};

type Log= { 
    type: "log";
    message: string;
};

type Task= Email | Log;  //discriminated union

const tasks: Task[] = [
  { type: "email", address: "test@test.com" },
  { type: "log", message: "User logged in" }
];


// APPROACH 2: USING function overloading -
// function processTask(task:Email): string;
// function processTask(task:Log): string;


function processTask(task: Task): string | undefined {
  if (task.type === "email") {   //type narrowing
    // send email
    return `Sent email to ${task.address}`;
  } else if (task.type === "log") {
    // log message
    return `Log: ${task.message}`;
  }
}



for (const task of tasks){
    const res= processTask(task);
    console.log(res);
}

