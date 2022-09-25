const { default: axios } = require("axios");
const fs = require("fs");
const path = require("path");
const solc = require("solc");
const { getApiEndpointFromChainId } = require("../../helpers/chainHelpers");

exports.createContract = (req, res, next) => {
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
    .readFileSync(
      path.join(path.dirname(require.main.filename), "contracts", "erc20.sol")
    )
    .toString();

  // CREATING THE .SOL FILE
  const contractFilePath = path.join(
    path.dirname(require.main.filename),
    "contracts",
    `${account}.sol`
  );

  const contract = `contract ${name} is ERC20('${name}', '${symbol.toUpperCase()}') {\n\n/// @notice Creates \`_amount\` token to \`_to\`. Must only be called by the owner (MasterChef).\nfunction mint(address _to, uint256 _amount) public {\n_mint(_to, _amount);\n}\n}`;

  const code = erc20Library + "\n\n" + contract;

  fs.writeFileSync(contractFilePath, code, {}, (err) => {
    console.log("an error occured while writing to file: ", err);
  });

  const fileContent = fs.readFileSync(contractFilePath).toString();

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
};

exports.verifyContract = async (req, res) => {
  const { contractAddress, chainId, account, contractName } = req.body;
  const { endpoint, apiKey } = getApiEndpointFromChainId(chainId);

  console.log("endpoint: ", endpoint, "apikey: ", apiKey);

  const contractFilePath = path.join(
    path.dirname(require.main.filename),
    "contracts",
    `${account}.sol`
  );
  const contractCode = fs.readFileSync(contractFilePath).toString();

  try {
    const verifyResult = await axios.post(
      endpoint,
      new URLSearchParams({
        apikey: apiKey,
        module: "contract",
        action: "verifysourcecode",
        contractaddress: contractAddress,
        sourceCode: contractCode,
        codeformat: "solidity-single-file",
        contractname: contractName,
        compilerversion: "v0.8.17+commit.8df45f5f",
        optimizationUsed: "0",
        licenseType: "3",
      })
    );

    console.log("verifyResult: ", verifyResult.data);

    try {
      fs.unlink(contractFilePath, (err) => {
        if (err) console.log("an error occured while deleting file: ", err);
        console.log("File deleted!");
      });
    } catch (e) {
      console.log("an error occured while deleting file (on catch): ", err);
    }

    let verified = false;

    while (!verified) {
      await new Promise((resolve) => setTimeout(resolve, 5000));

      try {
        const result = await axios.post(
          endpoint,
          new URLSearchParams({
            apikey: apiKey,
            guid: verifyResult.data.result,
            module: "contract",
            action: "checkverifystatus",
          })
        );

        console.log("check verify: ", result);

        if (result.data.status === "1") verified = true;
      } catch (e) {
        console.log("An error occured while verify checking: " + e);
      }
    }

    res.json({ verifyResult: verifyResult.data });
  } catch (e) {
    console.log("An error occured while verifying: " + e);
  }
};

exports.checkVerifyStatus = async (req, res, next) => {
  const { chainId, guid } = req.body;
  const { endpoint, apiKey } = getApiEndpointFromChainId(chainId);

  try {
    const result = await axios.post(
      endpoint,
      new URLSearchParams({
        apikey: apiKey,
        guid,
        module: "contract",
        action: "checkverifystatus",
      })
    );

    console.log("check verify: ", result);
    res.json({ verifyStatResult: result });
  } catch (e) {
    console.log("An error occured while verify checking: " + e);
  }
};

exports.getContractABI = async (req, res, next) => {
  const { contractAddress, chainId } = req.body;
  const { endpoint, apiKey } = getApiEndpointFromChainId(chainId);
  console.log("address: ", contractAddress, chainId);
  try {
    const abiResult = await axios.post(
      endpoint,
      new URLSearchParams({
        module: "contract",
        action: "getabi",
        address: contractAddress,
        apikey: apiKey,
      })
    );

    console.log("abiResult: ", JSON.parse(abiResult.data.result));

    res.json({ abiResult: JSON.parse(abiResult.data.result) });
  } catch (e) {
    console.log("An error occured while getting ABI: " + e);
    res.status(404).json({ abiResult: "Error!" });
  }
};
