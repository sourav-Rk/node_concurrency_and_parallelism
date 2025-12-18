const express = require("express");
const path = require("path");
const app = express();
const { Worker } = require("worker_threads");

app.get("/", (req, res) => {
  res.send("normal route");
});

app.get("/heavy", (req, res) => {
  const filename = path.join(__dirname, "heavy.task.js");
  const worker = new Worker(filename, { workerData: 100000000000 });

  worker.on("message", (data) => {
    res.send(data);
    return;
  });

  worker.on("error", (err) => {
    res.status(500).send("Worker error: " + err.message);
  });

  worker.on("exit", (code) => {
    if (code !== 0) {
      console.error(`Worker stopped with exit code ${code}`);
    }
  });
});

app.listen(4000, () => console.log("server running on port 4000"));
