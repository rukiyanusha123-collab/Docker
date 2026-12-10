const express = require("express");

const app = express();

app.get("/", (req, res) => {
  res.send("Day 5 CI/CD App Running!");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});