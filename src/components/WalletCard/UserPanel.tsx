import { useWeb3React } from '@web3-react/core'
import { Button } from 'components/Button'
import { Flex } from 'components/Flex'
import { formatAddress, isValidAddress } from 'components/helpers/addressHelpers'
import { Input } from 'components/Input'
import { Link } from 'components/Link'
import { StyledModal } from 'components/Modal'
import { CopyIcon, DeleteIcon } from 'components/Svg/icons'
import { Text } from 'components/Text'
import { addDeployedContract, deleteContract, getContractABI, getDeployedContracts } from 'helpers/contractHelpers'
import React, { useState } from 'react'
import styled from 'styled-components'

const Body = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  justify-content: flex-start;
  align-items: flex-start;
  gap: 3rem;
`

const Contracts = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
  width: 100%;
  max-height: 200px;
  overflow-y: auto;
`

interface Props {
  onDismiss: () => void
}

const UserPanel: React.FC<Props> = ({ onDismiss }) => {
  const [contracts, setContracts] = useState(getDeployedContracts())
  const [inputVal, setInputVal] = useState('')
  const [wrong, setWrong] = useState(false)
  const [right, setRight] = useState(false)
  const { chainId } = useWeb3React()

  const handleChange = (e) => {
    setInputVal(e.target.value)
  }

  const handleAdd = async () => {
    setWrong(false)
    setRight(false)
    const isValid = isValidAddress(inputVal)
    if (chainId && isValid) {
      try {
        // Checking if the contract exists and verified on the chain.
        const contractABI = await getContractABI(inputVal, chainId)
        if (contractABI.status === 404) {
          throw new Error("Contract not found! Make sure it's verified on the scanner or you're on the same network with the contract.")
        }

        // Adding the contract to user's local storage.
        const newContract = { address: inputVal, chainId }
        addDeployedContract(inputVal, chainId)
        setContracts((prev) => {
          if (prev) return ([...prev, newContract])
          else return ([newContract])
        })
        setRight(true)
      } catch (e) {
        setWrong(true)
        return alert(e)
      }
    } else {
      if (!isValid) {
        setWrong(true);
        return alert('Please double check the address you\'ve entered.')
      }
      alert('Please connect your wallet.')
    }
  }

  return (
    <StyledModal>
      <Text>Panel</Text>
      <Body>
        <Text>Contracts</Text>
        <Contracts>
          {contracts ?
            contracts.map((contract) => {

              const handleDelete = () => {
                deleteContract(contract.address)
                setContracts((prev) => prev!.filter((c) => c.address !== contract.address))
              }

              const handleCopy = () => {
                navigator.clipboard.writeText(contract.address)
                alert('Copied address to clipboard: ' + contract.address)
              }

              return (
                <Flex key={contract.address} alignItems='center' gap={1}>
                  <Link to={`/contracts/${contract.address}`} onClick={onDismiss}>
                    {formatAddress(contract.address)}
                  </Link>
                  <Text variant='s'>{'(chainId: '}{contract.chainId}{')'}</Text>
                  <CopyIcon width={24} onClick={handleCopy} cursor='pointer' />
                  <DeleteIcon width={24} onClick={handleDelete} cursor='pointer' />
                </Flex>
              )
            })
            :
            <Text>You don't have any contracts deployed.</Text>
          }
        </Contracts>
        <Input label="Contract Address" onChange={handleChange} value={inputVal} wrong={wrong} right={right} />
        <Button onClick={handleAdd}>Add</Button>
        <Text variant='s'>Make sure the contract is verified and you're on the same network while adding a new address!</Text>
      </Body>
    </StyledModal>
  )
}

export default UserPanel