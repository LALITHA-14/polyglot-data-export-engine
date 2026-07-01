const express = require("express");
const app = express();

app.use(express.json());

const exportRoutes = require("./routes/exportRoutes");
app.use("/exports", exportRoutes);

app.get("/", (req, res) => {
  res.send("Export Engine Running");
});

app.listen(8080, "0.0.0.0", () => {
  console.log("Server started on 8080");
});