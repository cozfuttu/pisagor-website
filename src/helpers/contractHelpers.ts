import { ContractProps } from "types/ContractProps";
import axios from "axios";
import { DEPLOYED_CONTRACTS_KEY } from "config";

export const createContract = async (
  contractProps: ContractProps,
  account: string
) => {
  const { data } = await axios.post("/api/contracts/erc20/createContract", {
    ...contractProps,
    account,
  });
  return { bytecode: data.bytecode, abi: data.abi };
};

export const verifyContract = async (contractAddress: string, chainId: number, account: string, contractName: string, contractArgumentsEncoded: string) => {
  const { data } = await axios.post("/api/contracts/erc20/verifyContract", {
    contractAddress, chainId, account, contractName, contractArgumentsEncoded
  });
  return { verifyResult: data.verifyResult };
}

export const getVerifyStatus = async (chainId: number, guid: string) => {
  const { data } = await axios.post("/api/contracts/erc20/verifyStatus", {
    chainId, guid
  });
  return { verifyStatResult: data.verifyStatResult };
}

export const getContractABI = async (contractAddress: string, chainId: number) => {
  const { data, status } = await axios.post("/api/contracts/erc20/getContractABI", {
    contractAddress, chainId
  }).catch(e => { console.log('e: ', e); return { data: e.response.data, status: e.response.status } });
  return { abiResult: data.abiResult, status };
}

export const getDeployedContracts = () => {
  const contractsStr = localStorage.getItem(DEPLOYED_CONTRACTS_KEY)

  if (contractsStr) {
    const contractsArray: Array<{ address: string, chainId: number }> = JSON.parse(contractsStr)
    return contractsArray
  }
  else return null
}

export const getDeployedContract = (address: string) => {
  const contractsStr = localStorage.getItem(DEPLOYED_CONTRACTS_KEY)

  if (contractsStr) {
    const contractsArray: Array<{ address: string, chainId: number }> = JSON.parse(contractsStr)
    const foundContract = contractsArray.find((contract) => contract.address === address)
    return foundContract
  }
  else return null
}

export const addDeployedContract = (address: string, chainId: number) => {
  const contractsStr = localStorage.getItem(DEPLOYED_CONTRACTS_KEY)
  const newContract = { address, chainId }
  if (contractsStr) {
    const contractsArray: Array<{ address: string, chainId: number }> = JSON.parse(contractsStr)
    localStorage.setItem(DEPLOYED_CONTRACTS_KEY, JSON.stringify([...contractsArray, newContract]))
  } else {
    localStorage.setItem(DEPLOYED_CONTRACTS_KEY, JSON.stringify([newContract]))
  }
}

export const deleteContract = (address: string) => {
  const contractsStr = localStorage.getItem(DEPLOYED_CONTRACTS_KEY)
  if (contractsStr) {
    const contractsArray: Array<{ address: string, chainId: number }> = JSON.parse(contractsStr)
    localStorage.setItem(DEPLOYED_CONTRACTS_KEY, JSON.stringify(contractsArray.filter((contractAddress) => contractAddress.address !== address)))
  }
}