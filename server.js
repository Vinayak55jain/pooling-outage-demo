const express = require("express");
const { register } = require("./metrics");

const app = express();

app.get("/metrics", async (_, res) => {
  res.set("Content-Type", register.contentType);
  res.end(await register.metrics());
});

app.listen(3000, () =>
  console.log("Metrics available at http://localhost:3000/metrics")
);
