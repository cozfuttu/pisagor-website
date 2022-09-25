const express = require("express");
const { contractRoutes } = require("./contracts");

const router = express.Router();

router.use("/contracts", contractRoutes);

exports.apiRoutes = router;
