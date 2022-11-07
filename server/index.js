const bodyParser = require("body-parser");
const express = require("express");
const path = require("path");
require("dotenv").config();
const { apiRoutes } = require("./routes");
const app = express();
const port = process.env.PORT || 8080;

// app.use("/", express.static("./build"));

app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

app.use("/", express.static(path.join(__dirname, "..", "build")));

app.use("/api", apiRoutes);

app.get("*", (req, res) => {
  res.sendFile("index.html", { root: path.join(__dirname, "..", "build") });
});

app.listen(port, () =>
  console.log(
    `Listening port ${port} and path to build is: ` +
      path.join(__dirname, "..", "build")
  )
);
