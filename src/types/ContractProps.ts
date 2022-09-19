export interface ContractProps {
  name: string;
  symbol: string;
  transferTax: boolean;
  transferTaxPercentage: string;
  whitelisting: boolean;
  antiWhale: boolean;
  antiWhalePercentage: string;
  limitedSupply: boolean;
  limitedSupplyAmount: string;
}
