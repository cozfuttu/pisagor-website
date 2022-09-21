import { WalletLinkConnector } from "@web3-react/walletlink-connector";
import { InjectedConnector } from "@web3-react/injected-connector";
import { WalletConnectConnector } from "@web3-react/walletconnect-connector";
import { injected, walletconnect, walletlink } from "../helpers/connectors";
import { MetamaskIcon, WalletConnectIcon, CoinbaseIcon } from "../Svg/icons";
import React from "react";

export interface Connector {
  title: string;
  Icon: React.FC;
  connector: InjectedConnector | WalletConnectConnector | WalletLinkConnector;
}

export const connectors: Connector[] = [
  {
    title: "Metamask",
    Icon: MetamaskIcon,
    connector: injected,
  },
  {
    title: "WalletConnect",
    Icon: WalletConnectIcon,
    connector: walletconnect,
  },
  {
    title: "Coinbase",
    Icon: CoinbaseIcon,
    connector: walletlink,
  },
];
