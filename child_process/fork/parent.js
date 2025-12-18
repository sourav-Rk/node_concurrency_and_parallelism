// fork — Parallel Node.js Work

// What it does
//     Spawns a Node.js process
//     Enables IPC (message passing)
//     Best for CPU-heavy JavaScript tasks

// When to use
//     Heavy calculations
//     Background jobs
//     Parallel processing
//     Worker-style tasks

// When NOT to use
//     Running non-Node programs
//     Small tasks

const { fork } = require("child_process");
const path = require("path");

const filePath = path.join(__dirname, "child.js");
const child = fork(filePath);

child.on("message", (data) => {
  console.log("message from child");
});

child.send("message from parent");
