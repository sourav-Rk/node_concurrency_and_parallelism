// exec — Run Small Shell Commands
// --> What it does
//       Runs a command inside a shell
//       Buffers the entire output in memory
//       Returns the output once the command finishes

// --> When to use
//       Small system commands
//       Git commands
//       OS utilities
//       Commands with limited output

//-->  When NOT to use
//   Large output
//   Long-running processes
//   User input (security risk)

const { exec } = require("child_process");

exec("node -v", (error, data) => {
  console.log(data);
});

exec("git status", (error, stdout, stderr) => {
  if (error) {
    console.log(error);
    return;
  }
  console.log(stdout);
});
