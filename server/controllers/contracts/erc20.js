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

  const constructorParamsStr = [
    limitedSupply && "uint256 _maxSupply",
    antiWhale && "uint16 _maxTransferPercentage",
  ]
    .filter(Boolean)
    .join(", "); // Expected result = 'uint256 _maxSupply, uint16 _maxTransferPercentage'

  const constructorBodyStr = [
    limitedSupply && "MAX_SUPPLY = _maxSupply;",
    antiWhale &&
      'if(_maxTransferPercentage > 10000) revert("Value must be 10000 or less!");\n\t\tmaxTransferPercentage = _maxTransferPercentage;',
  ]
    .filter(Boolean)
    .join("\n\n\t\t");

  const constructorStr = `constructor(${constructorParamsStr}) ERC20("${name}","${symbol.toUpperCase()}") {\n\t\t${constructorBodyStr}\n\t}`;

  const contractBody = [
    "function burn(uint256 amount) public {\n\t\t_burn(msg.sender, amount);\n\t}",
    limitedSupply &&
      "// ======== MAX SUPPLY ========\n\n\tuint256 public immutable MAX_SUPPLY;",
    `function mint(address to, uint256 amount) external onlyOwner {\n\t\t${
      limitedSupply
        ? "if(totalSupply() + amount > MAX_SUPPLY){\n\t\t\tamount = MAX_SUPPLY - totalSupply();\n\t\t}\n\n\t\t"
        : ""
    }_mint(to, amount);\n\t}`,
    antiWhale &&
      `// ======== ANTI WHALE ========\n\n\tuint16 public maxTransferPercentage;\n\n\tmapping (address => bool) private antiWhaleWhitelist;\n\n\terror AntiWhale();\n\n\tfunction setMaxTransferPercentage(uint16 percentage) external onlyOwner {\n\t\tif(percentage > 10000) revert("Value must be 10000 or less!");\n\t\tmaxTransferPercentage = percentage;\n\t}\n\n\tfunction setAntiWhaleWhitelist(address user, bool status) external onlyOwner {\n\t\tantiWhaleWhitelist[user] = status;\n\t}\n\n\tfunction getMaxTransferAmount() public view returns(uint256 maxTransferAmount){\n\t\tmaxTransferAmount = totalSupply() * maxTransferPercentage / 10000;\n\t}\n\n\tfunction getAntiWhaleWhitelist(address user) public view returns(bool){\n\t\treturn antiWhaleWhitelist[user];\n\t}`,
    antiWhale &&
      `function _beforeTokenTransfer(\n\t\taddress from,\n\t\taddress to,\n\t\tuint256 amount\n\t) internal virtual override {\n\t\tif(from == address(0) || to == address(0)) return;\n\t\tif(getAntiWhaleWhitelist(from) || getAntiWhaleWhitelist(to)) return;\n\t\tif(amount > getMaxTransferAmount()) revert AntiWhale();\n\t}`,
  ]
    .filter(Boolean)
    .join("\n\n\t");

  const contract = `contract ${name} is ERC20, Ownable {\n\n\t${constructorStr}\n\n\t${contractBody}\n}`;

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
  const {
    contractAddress,
    chainId,
    account,
    contractName,
    contractArgumentsEncoded,
  } = req.body;
  const { endpoint, apiKey } = getApiEndpointFromChainId(chainId);

  console.log("endpoint: ", endpoint, "apikey: ", apiKey);

  const contractFilePath = path.join(
    path.dirname(require.main.filename),
    "contracts",
    `${account}.sol`
  );
  const contractCode = fs.readFileSync(contractFilePath).toString();

  try {
    // Fallback in case contract is not found on the scanner, this ensures that the contract is deployed (transaction not pending) on the scanner.
    let submitted = false;
    while (!submitted) {
      var verifyResult = await axios.post(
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
          constructorArguements: contractArgumentsEncoded,
        })
      );

      console.log("verifyResult: ", verifyResult.data);

      if (verifyResult.data.result.startsWith("Unable to locate"))
        new Promise((resolve) => setTimeout(resolve, 5000));
      else submitted = true;
    }

    /*     try {
        fs.unlink(contractFilePath, (err) => {
          if (err) console.log("an error occured while deleting file: ", err);
          console.log("File deleted!");
        });
      } catch (e) {
        console.log("an error occured while deleting file (on catch): ", err);
      } */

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
