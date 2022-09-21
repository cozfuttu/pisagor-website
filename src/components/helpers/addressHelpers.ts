export const formatAddress = (address: string) => {
  return `${address.slice(0, 4)}...${address.slice(-4)}`;
};

export const isValidAddress = (address: string) => {
  return address.includes('0x') && address.length === 42
}