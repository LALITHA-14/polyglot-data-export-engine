const parquet = require("parquetjs-lite");
const { Pool } = require("pg");
const QueryStream = require("pg-query-stream");
const { mapRow } = require("./mapper");

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

async function exportJob(job, res) {
  res.setHeader("Content-Type", "application/octet-stream");

  const schema = new parquet.ParquetSchema({
    id: { type: "INT64" },
    name: { type: "UTF8" },
    value: { type: "DOUBLE" },
    created_at: { type: "TIMESTAMP_MILLIS" }
  });

  const writer = await parquet.ParquetWriter.openStream(schema, res);

  const client = await pool.connect();
  const query = new QueryStream("SELECT * FROM records");
  const stream = client.query(query);

  stream.on("data", async row => {
    await writer.appendRow(mapRow(row, job.columns));
  });

  stream.on("end", async () => {
    await writer.close();
    client.release();
  });
}

module.exports = { export: exportJob };