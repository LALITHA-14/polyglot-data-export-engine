const express = require("express");
const router = express.Router();
const controller = require("../controllers/exportController");

router.post("/", controller.createExport);
router.get("/:exportId/download", controller.downloadExport);
router.get("/benchmark", controller.runBenchmark);

module.exports = router;