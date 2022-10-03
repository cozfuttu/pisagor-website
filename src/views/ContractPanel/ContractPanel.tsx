import { useWeb3React } from '@web3-react/core'
import { Accordion, Button, Divider, Flex, Form, Input, Layout, Text } from 'components'
import { formatAddress } from 'components/helpers/addressHelpers'
import { CopyIcon, InfoIcon } from 'components/Svg/icons'
import { getContractABI, getDeployedContract } from 'helpers/contractHelpers'
import useBreakpoints from 'hooks/useBreakpoints'
import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import Web3 from 'web3'
import { AbiItem } from 'web3-utils'
import Tippy from '@tippyjs/react'

const TOOLTIP_TEXTS = [
  // Vanilla ERC20 Contract
  {
    name: 'allowance',
    details: 'The ERC-20 standard allows an address to give an allowance to another address (spender) to be able to retrieve tokens from it.This getter returns the remaining number of tokens that the spender will be allowed to spend on behalf of owner.',
  },
  {
    name: 'approve',
    details: 'Set the amount of allowance the spender is allowed to transfer from the function caller (msg.sender) balance. Do not forget to enter the amount multiplied by the decimals.',
  },
  {
    name: 'balanceOf',
    details: 'Returns the amount of tokens owned by an address (account).',
  },
  {
    name: 'decimals',
    details: 'Returns the number of decimals the token uses - e.g. 8, means to divide the token amount by 100000000 to get its user representation.',
  },
  {
    name: 'decreaseAllowance',
    details: 'Atomically decreases the allowance granted to spender by the caller.',
  },
  {
    name: 'increaseAllowance',
    details: 'Atomically increases the allowance granted to spender by the caller.',
  },
  {
    name: 'mint',
    details: 'Creates/Mints the amount of tokens entered to the given address (to), increasing the total supply. Do not forget to enter the amount multiplied by the decimals.',
  },
  {
    name: 'burn',
    details: 'Destroys/Burns the amount of tokens entered to the burn address, reducing the total supply. Do not forget to enter the amount multiplied by the decimals.',
  },
  {
    name: 'name',
    details: 'Returns the name of the token.',
  },
  {
    name: 'symbol',
    details: 'Returns the symbol of the token.',
  },
  {
    name: 'totalSupply',
    details: 'Returns the amount of tokens in existence. Since there are no floats in Solidity, most tokens adopt 18 decimals and will return the total supply and other results as followed 1000000000000000000 for 1 token. Be careful though, not every token has 18 decimals.',
  },
  {
    name: 'transfer',
    details: 'Moves the amount of tokens from the function caller address (msg.sender) to the recipient address. Do not forget to enter the amount multiplied by the decimals.',
  },
  {
    name: 'transferFrom',
    details: 'Moves the amount of tokens from sender to recipient using the allowance mechanism. Do not forget to enter the amount multiplied by the decimals.',
  },
  {
    name: 'owner',
    details: 'Returns the owner address.',
  },
  {
    name: 'renounceOwnership',
    details: 'Renouncing ownership will leave the contract without an owner, thereby removing any functionality that is only available to the owner.',
  },
  {
    name: 'transferOwnership',
    details: 'Transfers the ownership to the given address.',
  },

  // Limited Supply Modifications
  {
    name: 'MAX_SUPPLY',
    details: 'Returns the maximum supply the token\'s total supply reach. This value is multiplied by the decimals.',
  },

  // Anti-whale Modifications
  {
    name: 'getAntiWhaleWhitelist',
    details: 'Returns the addresses won\'t be affected by the anti whale mechanic.',
  },
  {
    name: 'getMaxTransferAmount',
    details: 'Returns the maximum amount any user can transfer.',
  },
  {
    name: 'maxTransferPercentage',
    details: 'Returns the maximum transfer percentage.',
  },
  {
    name: 'setAntiWhaleWhitelist',
    details: 'Sets the addresses won\'t be affected by the anti whale mechanic.',
  },
  {
    name: 'setMaxTransferPercentage',
    details: 'Changes the maximum transfer percentage to the given number. ',
  },
]

const ContractPanel = () => {
  const { contractAddress } = useParams()
  const { account, chainId, library } = useWeb3React<Web3>()
  const { isM } = useBreakpoints()
  const [abi, setAbi] = useState<AbiItem[]>([])
  const [contractData, setContractData] = useState({})
  const [error, setError] = useState(null)

  // FETCHING ABI FROM BACKEND
  useEffect(() => {

    const getAbi = async (contractAddress: string, chainId: number) => {
      const { abiResult, status } = await getContractABI(contractAddress, chainId)
      if (status > 400) return setError(abiResult)
      setError(null)
      setAbi(abiResult.filter((abiObject) => abiObject.type === 'function'))
    }

    if (contractAddress && chainId) {
      try {
        const contract = getDeployedContract(contractAddress)

        // MAKING SURE USER IS ON THE SAME NETWORK WITH THE CONTRACT. IF NOT, REQUESTING A NETWORK SWITCH.
        if (contract && contract?.chainId !== chainId) {
          console.log('0x' + contract?.chainId.toString(16))
          //@ts-ignore
          library.currentProvider.request({ method: 'wallet_switchEthereumChain', params: [{ chainId: '0x' + contract?.chainId.toString(16) }] })
        }

        getAbi(contractAddress, chainId)
      } catch (e: any) {
        console.log('error: ', e)
        setError(e)
      }
    }

  }, [chainId, library?.currentProvider, contractAddress])

  // FETCHING VIEW AND PURE FUNCTION DATA FROM CONTRACT
  useEffect(() => {

    if (abi.length !== 0 && library && contractAddress) {

      const contract = new library.eth.Contract(abi, contractAddress)

      abi.filter((abiItem) => abiItem.stateMutability === 'view' || abiItem.stateMutability === 'pure').forEach((abiItem) => {
        if (abiItem.name && abiItem.inputs && abiItem.inputs.length === 0) {
          contract.methods[abiItem.name]().call({ from: account }, (err, res) => {
            if (err) return console.log('an error occured while fetching data: ', err)
            setContractData((prev) => ({ ...prev, [abiItem.name!]: res }))
          })
        }
      })

    }
  }, [abi, library, contractAddress, account, setContractData])

  console.log('abi: ', abi)

  const handleCall = (e: any, functionName: string) => {
    e.preventDefault()
    if (library) {

      const contract = new library.eth.Contract(abi, contractAddress)
      const params: string[] = []

      for (let i = 0; i < e.target.childElementCount - 1; i++) {
        params.push(e.target[i].value)
      }

      contract.methods[functionName](...params).call({ from: account }, (err, res: string) => {
        if (err) return console.log('an error occured: ', err)
        const resFormatted = res.includes('0x') ? formatAddress(res) : res
        return setContractData((prev) => ({ ...prev, [functionName]: resFormatted }))
      })

    }
  }

  const handleSend = (e: any, functionName: string) => {
    e.preventDefault()
    if (library) {

      const contract = new library.eth.Contract(abi, contractAddress)
      const params: string[] = []

      for (let i = 0; i < e.target.childElementCount - 1; i++) {
        params.push(e.target[i].value)
      }

      contract.methods[functionName](...params).send({ from: account }, (err, res) => {
        if (err) return console.log('an error occured: ', err)
        return setContractData((prev) => ({ ...prev, [functionName]: res }))
      }).on('receipt', (receipt) => console.log('receipt: ', receipt))

    }
  }

  const viewFunctions = abi.filter((abiItem) => abiItem.stateMutability === 'view' || abiItem.stateMutability === 'pure').map((abiItem) => {

    const handleCopy = () => {
      navigator.clipboard.writeText(contractData[abiItem.name!])
      alert('Copied address to clipboard: ' + contractData[abiItem.name!])
    }

    const isAddress = contractData[abiItem.name!]?.includes('0x')
    const resFormatted = isAddress ? formatAddress(contractData[abiItem.name!]) : contractData[abiItem.name!]

    const tooltipText = TOOLTIP_TEXTS.find((tooltip) => tooltip.name === abiItem.name)?.details

    if (abiItem.inputs && abiItem.name && abiItem.inputs.length !== 0) {
      return (
        <Accordion key={abiItem.name} header={abiItem.name} tooltip={tooltipText}>
          <Form onSubmit={(e) => handleCall(e, abiItem.name!)}>
            {abiItem.inputs.map((abiInput, index) => {
              return <Input key={abiItem.name + `${index}`} label={abiInput.name || abiInput.type} name={abiInput.name} placeholder={abiInput.type} />
            })}
            <Button type="submit">Call</Button>
            {contractData[abiItem.name!] && <Text variant='s'>Result: {resFormatted}</Text>}
          </Form>
        </Accordion >
      )
    }

    return (
      <Text variant='s' key={abiItem.name} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        {abiItem.name}:&nbsp;{resFormatted}
        {tooltipText && <Tippy content={tooltipText}><span><InfoIcon width={24} /></span></Tippy>}
        {isAddress && <CopyIcon width={24} onClick={handleCopy} />}
      </Text>
    )
  })

  const writeFunctions = abi.filter((abiItem) => abiItem.stateMutability === 'nonpayable' || abiItem.stateMutability === 'payable').map((abiItem) => {

    const handleCopy = () => {
      navigator.clipboard.writeText(contractData[abiItem.name!])
      alert('Copied address to clipboard: ' + contractData[abiItem.name!])
    }

    const isAddress = contractData[abiItem.name!]?.includes('0x')
    const resFormatted = isAddress ? formatAddress(contractData[abiItem.name!]) : contractData[abiItem.name!]

    const tooltipText = TOOLTIP_TEXTS.find((tooltip) => tooltip.name === abiItem.name)?.details

    if (abiItem.inputs && abiItem.name && abiItem.inputs.length !== 0) {
      return (
        <Accordion key={abiItem.name} header={abiItem.name} tooltip={tooltipText}>
          <Form onSubmit={(e) => handleSend(e, abiItem.name!)}>
            {abiItem.inputs.map((abiInput, index) => {
              return <Input key={abiInput.name + `${index}`} label={abiInput.name} name={abiInput.name} placeholder={abiInput.type} />
            })}
            <Button type='submit'>Send</Button>
            {contractData[abiItem.name!] && <Text variant='s' style={{ maxWidth: '450px', wordBreak: 'break-word', display: 'flex', alignItems: 'center' }}>Tx Hash: {resFormatted}<CopyIcon width={24} onClick={handleCopy} /></Text>}
          </Form>
        </Accordion>
      )
    }

    return (
      <Text variant='s' key={abiItem.name} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        {abiItem.name}:
        {tooltipText && <Tippy content={tooltipText}><span><InfoIcon width={24} /></span></Tippy>}
        {<Form onSubmit={(e) => handleSend(e, abiItem.name!)}> <Button type='submit' small>Send</Button> </Form>}
      </Text>
    )
  })

  if (!chainId) {
    <Layout>
      <Text variant="l">Please connect your wallet.</Text>
    </Layout>
  }

  if (error) {
    return (
      <Layout>
        <Text variant="l">Contract not found, it's either not verified, you're on the wrong chain or you've entered a wrong address.</Text>
      </Layout>
    )
  }

  return (
    <Layout style={{ flexWrap: 'wrap' }}>
      <Flex flexDirection='column' gap={2} alignItems='center'>
        <Text variant='l' color="primary" bold>View Functions</Text>
        <Flex flexDirection='column' gap={2} alignItems='flex-start' style={{ maxHeight: '600px', overflowY: 'auto' }} padding={1}>
          {viewFunctions}
        </Flex>
      </Flex>
      <Divider vertical={!isM} fullWidth={isM} />
      <Flex flexDirection='column' gap={2} alignItems='center'>
        <Text variant='l' color="secondary" bold>Write Functions</Text>
        <Flex flexDirection='column' gap={2} alignItems='flex-start' style={{ maxHeight: '600px', overflowY: 'auto' }} padding={1}>
          {writeFunctions}
        </Flex>
      </Flex>
    </Layout>
  )
}

export default ContractPanel