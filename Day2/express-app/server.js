const express = require("express");

const app = express();

app.get("/", (req, res) => {
  res.send("Hello Docker - Express App!");
});

app.listen(5000, () => {
  console.log("Express server running on port 5000");
});