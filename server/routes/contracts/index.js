const express = require("express");
const { erc20Routes } = require("./erc20");

const router = express.Router();

router.use("/erc20", erc20Routes);

exports.contractRoutes = router;
