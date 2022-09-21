const getApiEndpointFromChainId = (chainId) => {
  let endpoint = "";
  let apiKey = "";
  switch (chainId) {
    case 1:
      endpoint = "https://api.etherscan.io/api";
      apiKey = process.env.ETHEREUM_API_KEY;
      break;
    case 3:
      endpoint = "https://api-ropsten.etherscan.io/api";
      apiKey = process.env.ETHEREUM_API_KEY;
      break;
    case 4:
      endpoint = "https://api-rinkeby.etherscan.io/api";
      apiKey = process.env.ETHEREUM_API_KEY;
      break;
    case 5:
      endpoint = "https://api-goerli.etherscan.io/api";
      apiKey = process.env.ETHEREUM_API_KEY;
      break;
    case 42:
      endpoint = "https://api-kovan.etherscan.io/api";
      apiKey = process.env.ETHEREUM_API_KEY;
      break;
    case 56:
      endpoint = "https://api.bscscan.com/api";
      apiKey = process.env.BINANCE_API_KEY;
      break;
    case 97:
      endpoint = "https://api-testnet.bscscan.com/api";
      apiKey = process.env.BINANCE_API_KEY;
      break;
    case 137:
      endpoint = "https://api.polygonscan.com/api";
      apiKey = process.env.POLYGON_API_KEY;
      break;
    case 80001:
      endpoint = "https://api-testnet.polygonscan.com/api";
      apiKey = process.env.POLYGON_API_KEY;
      break;
  }

  return { endpoint, apiKey };
};

module.exports = { getApiEndpointFromChainId };
