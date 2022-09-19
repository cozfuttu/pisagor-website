const bodyParser = require("body-parser");
const express = require("express");
const fs = require("fs");
const solc = require("solc");
const app = express();
const port = process.env.PORT || 5000;

// app.use("/", express.static("./build"));

app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

app.use("/api/createContract", (req, res, next) => {
  const {
    name,
    symbol,
    transferTax,
    transferTaxPercentage,
    whitelisting,
    antiWhale,
    antiWhalePercentage,
    limitedSupply,
    limitedSupplyAmount,
    account,
  } = req.body;

  const erc20Library = fs
    .readFileSync("./server/contracts/erc20.sol")
    .toString();

  // CREATING THE .SOL FILE
  const path = `./server/contracts/${account}.sol`;

  const contract = `contract ${name} is ERC20('${name}', '${symbol.toUpperCase()}') {\n\n/// @notice Creates \`_amount\` token to \`_to\`. Must only be called by the owner (MasterChef).\nfunction mint(address _to, uint256 _amount) public {\n_mint(_to, _amount);\n}\n}`;

  const code = erc20Library + "\n\n" + contract;

  fs.writeFileSync(path, code, {}, (err) => {
    console.log("an error occured: ", err);
  });

  const fileContent = fs.readFileSync(path).toString();

  // COMPILING THE .SOL FILE
  const input = {
    language: "Solidity",
    sources: {
      [`${account}.sol`]: {
        content: fileContent,
      },
    },
    settings: {
      outputSelection: {
        "*": {
          "*": ["*"],
        },
      },
    },
  };

  const output = JSON.parse(solc.compile(JSON.stringify(input)));

  /*   for (var contractName in output.contracts[`${account}.sol`]) {
    console.log(
      contractName +
        ": " +
        output.contracts["test.sol"][contractName].evm.bytecode
    );
  } */

  const bytecode = output.contracts[`${account}.sol`][name].evm.bytecode.object;
  const abi = output.contracts[`${account}.sol`][name].abi;

  res.send({ bytecode: "0x" + bytecode, abi });
});

app.listen(port, () => console.log(`Listening port ${port}`));
