const jobStore = require("../services/jobStore");
const csv = require("../services/csvExporter");
const json = require("../services/jsonExporter");
const xml = require("../services/xmlExporter");
const parquet = require("../services/parquetExporter");

exports.createExport = (req, res) => {
  const { format } = req.body;

  const exportId = jobStore.create({
    format
  });

  res.status(201).json({
    exportId,
    status: "pending"
  });
};

exports.downloadExport = async (req, res) => {
  const job = jobStore.get(req.params.exportId);

  if (!job) return res.status(404).send("Not found");

  if (job.format === "csv") return csv.stream(res);
  if (job.format === "json") return json.stream(res);
  if (job.format === "xml") return xml.stream(res);
  if (job.format === "parquet") return parquet.stream(res);

  res.status(400).send("Invalid format");
};

exports.runBenchmark = async (req, res) => {
  const result = await require("../services/benchmarkService").run();
  res.json(result);
};