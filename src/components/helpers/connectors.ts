import { InjectedConnector } from "@web3-react/injected-connector";
import { WalletConnectConnector } from "@web3-react/walletconnect-connector";
import { WalletLinkConnector } from "@web3-react/walletlink-connector";

export const RPC_URLS = {
  1: "https://eth-mainnet.public.blastapi.io", // ETH Mainnet
  3: "https://ropsten.infura.io/v3/9aa3d95b3bc440fa88ea12eaa4456161", // Ropsten Testnet (ETH)
  4: "https://rinkeby.infura.io/v3/9aa3d95b3bc440fa88ea12eaa4456161", // Rinkeby Testnet (ETH)
  5: "https://eth-goerli.public.blastapi.io", // Görli Testnet (ETH)
  //  42: "", // Kovan Testnet (ETH)
  56: "https://bsc-dataseed.binance.org", // BSC Mainnet
  97: "https://data-seed-prebsc-1-s1.binance.org:8545", // BSC Testnet
  137: "https://polygon-rpc.com/", // Polygon Mainnet
  80001: "https://matic-mumbai.chainstacklabs.com", // Polygon Testnet (Polygon)
};

// metamask
export const injected = new InjectedConnector({});

// walletconnect
export const walletconnect = new WalletConnectConnector({
  rpc: RPC_URLS,
  qrcode: true,
});

// coinbase
export const walletlink = new WalletLinkConnector({
  url: RPC_URLS[137],
  appName: "Pisagor Services",
});
