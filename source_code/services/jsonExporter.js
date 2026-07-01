const { Pool } = require("pg");
const QueryStream = require("pg-query-stream");
const { mapRow } = require("./mapper");

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

async function exportJob(job, res) {
  const client = await pool.connect();

  res.setHeader("Content-Type", "application/json");

  let first = true;
  res.write("[");

  const query = new QueryStream("SELECT * FROM records");
  const stream = client.query(query);

  stream.on("data", row => {
    const mapped = mapRow(row, job.columns);

    if (!first) res.write(",");
    res.write(JSON.stringify(mapped));
    first = false;
  });

  stream.on("end", () => {
    res.write("]");
    res.end();
    client.release();
  });
}

module.exports = { export: exportJob };