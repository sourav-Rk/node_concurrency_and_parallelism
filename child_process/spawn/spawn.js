// spawn — Streaming & Large Tasks

// What it does
//   Starts a process and streams output
//   Handles data chunk by chunk
//   Does NOT buffer output in memory

//  What it does
//     Starts a process and streams output
//     Handles data chunk by chunk
//     Does NOT buffer output in memory

// When NOT to use
//   Small, simple commands

const { spawn } = require("child_process");

const ping = spawn("ping", ["google.com"]);

ping.stdout.on("data", (data) => {
  console.log(`output : ${data}`);
});

ping.stderr.on("error", (error) => {
  console.log(`Error : ${error}`);
});

ping.on("close", (code) => {
  console.log(`process existed with code ${code}`);
});
