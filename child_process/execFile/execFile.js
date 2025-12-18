// execFile — Secure File Execution

// What it does
//   Executes a file directly
//   Does not use a shell
//   Safer and faster than exec

// When to use
//   Running trusted scripts
//   Running Node / Python scripts
//   Avoiding shell injection

// When NOT to use
//   When shell features (|, &&, redirection) are required

const { execFile } = require("child_process");
const path = require("path");
const { stdout } = require("process");

const filePath = path.join(__dirname, "test.js");

execFile("node", [filePath], (error, stdout) => {
  console.log(stdout);
});

execFile("node", ["-v"], (error, data) => {
  if (error) {
    console.log(error);
    return;
  }
  console.log(data);
});
