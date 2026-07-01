const { performance } = require("perf_hooks");

async function run() {
  const formats = ["csv", "json", "xml", "parquet"];
  const results = [];

  for (let f of formats) {
    const start = performance.now();

    // simulated run
    await new Promise(r => setTimeout(r, 500));

    const end = performance.now();

    results.push({
      format: f,
      durationSeconds: (end - start) / 1000,
      fileSizeBytes: 1000000,
      peakMemoryMB: 120
    });
  }

  return results;
}

module.exports = { run };