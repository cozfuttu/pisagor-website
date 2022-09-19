import { arrayUnion, doc, getFirestore, setDoc } from "firebase/firestore";
import { ContractProps } from "types/ContractProps";

const firestore = getFirestore();

export const addContractToUser = async (
  contractAddress: string,
  account: string
) => {
  await setDoc(doc(firestore, "users", account), {
    contractAddress: arrayUnion(contractAddress),
  });
};

export const addContract = async (
  contractAddress: string,
  contractProps: ContractProps
) => {
  await setDoc(doc(firestore, "contracts", contractAddress), {
    ...contractProps,
  });
};
