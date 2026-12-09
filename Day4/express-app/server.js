const express = require("express");

const app = express();

app.get("/", (req, res) => {
  res.send("Day 4 Docker App Running!");
});

app.get("/health", (req, res) => {
  res.send("OK");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});