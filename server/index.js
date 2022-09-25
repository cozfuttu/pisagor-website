const bodyParser = require("body-parser");
const express = require("express");
require("dotenv").config();
const { apiRoutes } = require("./routes");
const app = express();
const port = process.env.PORT || 5000;

// app.use("/", express.static("./build"));

app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

app.use("/api", apiRoutes);

app.listen(port, () => console.log(`Listening port ${port}`));
