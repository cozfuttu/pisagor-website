import { ContractProps } from "types/ContractProps";
import axios from "axios";
import { DEPLOYED_CONTRACTS_KEY } from "config";

export const createContract = async (
  contractProps: ContractProps,
  account: string
) => {
  const { data } = await axios.post("/api/createContract", {
    ...contractProps,
    account,
  });
  return { bytecode: data.bytecode, abi: data.abi };
};

export const verifyContract = async (contractAddress: string, chainId: number, account: string, contractName: string) => {
  const { data } = await axios.post("/api/verifyContract", {
    contractAddress, chainId, account, contractName
  });
  return { verifyResult: data.verifyResult };
}

export const getContractABI = async (contractAddress: string, chainId: number) => {
  const { data, status } = await axios.post("/api/getContractABI", {
    contractAddress, chainId
  }).catch(e => { console.log('e: ', e); return { data: e.response.data, status: e.response.status } });
  return { abiResult: data.abiResult, status };
}

export const getDeployedContracts = () => {
  const contractsStr = localStorage.getItem(DEPLOYED_CONTRACTS_KEY)

  if (contractsStr) {
    const contractsArray: string[] = JSON.parse(contractsStr)
    return contractsArray
  }
  else return null
}

export const addDeployedContract = (address: string) => {
  const contractsStr = localStorage.getItem(DEPLOYED_CONTRACTS_KEY)
  if (contractsStr) {
    const contractsArray = JSON.parse(contractsStr)
    localStorage.setItem(DEPLOYED_CONTRACTS_KEY, JSON.stringify([...contractsArray, address]))
  } else {
    localStorage.setItem(DEPLOYED_CONTRACTS_KEY, JSON.stringify([address]))
  }
}