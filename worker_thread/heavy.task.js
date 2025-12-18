const { workerData, parentPort } = require("worker_threads");

function runHeavy(n) {
  let count = 0;
  for (let i = 0; i < n; i++) {
    count++;
  }
  return count;
}

parentPort.postMessage(runHeavy(workerData));
