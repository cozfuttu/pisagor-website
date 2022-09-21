const map = {
  endpoint: {
    1: "https://api.etherscan.io/api",
    3: "https://api-ropsten.etherscan.io/api",
    4: "https://api-rinkeby.etherscan.io/api",
    5: "https://api-goerli.etherscan.io/api",
    42: "https://api-kovan.etherscan.io/api",
    56: "https://api.bscscan.com/api",
    97: "https://api-testnet.bscscan.com/api",
    137: "https://api.polygonscan.com/api",
    80001: "https://api-testnet.polygonscan.com/api",
  },
  apiKey: {
    1: process.env.ETHEREUM_API_KEY,
    3: process.env.ETHEREUM_API_KEY,
    4: process.env.ETHEREUM_API_KEY,
    5: process.env.ETHEREUM_API_KEY,
    42: process.env.ETHEREUM_API_KEY,
    56: process.env.BINANCE_API_KEY,
    97: process.env.BINANCE_API_KEY,
    137: process.env.POLYGON_API_KEY,
    80001: process.env.POLYGON_API_KEY,
  },
};

const getApiEndpointFromChainId = (chainId) => {
  const endpoint = map.endpoint[chainId];
  const apiKey = map.apiKey[chainId];

  return { endpoint, apiKey };
};

module.exports = { getApiEndpointFromChainId };
