const express = require("express");
const {
  createContract,
  verifyContract,
  checkVerifyStatus,
  getContractABI,
} = require("../../controllers/contracts/erc20");

const router = express.Router();

router.use("/createContract", createContract);
router.use("/verifyContract", verifyContract);
router.use("/checkVerifyStatus", checkVerifyStatus);
router.use("/getContractABI", getContractABI);

exports.erc20Routes = router;
