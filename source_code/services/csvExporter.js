const { Pool } = require("pg");

const pool = new Pool({
  connectionString: process.env.DATABASE_URL
});

exports.stream = async (res) => {
  res.setHeader("Content-Type", "text/csv");
  res.setHeader("Content-Disposition", 'attachment; filename="export.csv"');

  const client = await pool.connect();
  const result = await client.query("SELECT * FROM records LIMIT 1000");

  res.write("id,created_at,name,value,metadata\n");

  for (const row of result.rows) {
    res.write(
      `${row.id},${row.created_at},${row.name},${row.value},"${JSON.stringify(row.metadata)}"\n`
    );
  }

  res.end();
  client.release();
};