const express = require("express");

const app = express();

app.use("/six", (req, res) => {
  res.send("hello from the six1");
});

app.use("/", (req, res) => {
  res.send("hello from the server");
});

app.listen(8080, () => {
  console.log("listen 8080 successful");
});
