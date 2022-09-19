import { ContractProps } from "types/ContractProps";
import axios from "axios";

const createContract = async (
  contractProps: ContractProps,
  account: string
) => {
  const { data } = await axios.post("/api/createContract", {
    ...contractProps,
    account,
  });
  return { bytecode: data.bytecode, abi: data.abi };
};

export default createContract;
