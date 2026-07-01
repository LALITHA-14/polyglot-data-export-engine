const { Pool } = require("pg");
const QueryStream = require("pg-query-stream");
const { mapRow } = require("./mapper");
const zlib = require("zlib");

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

function toXML(obj) {
  let xml = "";
  for (let k in obj) {
    if (typeof obj[k] === "object") {
      xml += `<${k}>${JSON.stringify(obj[k])}</${k}>`;
    } else {
      xml += `<${k}>${obj[k]}</${k}>`;
    }
  }
  return xml;
}

async function exportJob(job, res) {
  res.setHeader("Content-Type", "application/xml");

  let output = res;

  if (job.compression === "gzip") {
    res.setHeader("Content-Encoding", "gzip");
    const gzip = zlib.createGzip();
    gzip.pipe(res);
    output = gzip;
  }

  const client = await pool.connect();
  const query = new QueryStream("SELECT * FROM records");
  const stream = client.query(query);

  output.write("<records>");

  stream.on("data", row => {
    output.write(`<record>${toXML(mapRow(row, job.columns))}</record>`);
  });

  stream.on("end", () => {
    output.write("</records>");
    output.end();
    client.release();
  });
}

module.exports = { export: exportJob };