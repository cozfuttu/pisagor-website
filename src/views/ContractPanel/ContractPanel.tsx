import { useWeb3React } from '@web3-react/core'
import { Accordion, Button, Divider, Flex, Form, Input, Layout, Text } from 'components'
import { formatAddress } from 'components/helpers/addressHelpers'
import { CopyIcon } from 'components/Svg/icons'
import { getContractABI, getDeployedContract } from 'helpers/contractHelpers'
import useBreakpoints from 'hooks/useBreakpoints'
import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import Web3 from 'web3'
import { AbiItem } from 'web3-utils'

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

        // MAKING SURE USER IS ON THE SAME NETWORK WITH THE CONTRACT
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

    if (abiItem.inputs && abiItem.inputs.length !== 0) {
      return (
        <Accordion key={abiItem.name} header={abiItem.name}>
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
      <Text variant='s' key={abiItem.name} style={{ display: 'flex', alignItems: 'center' }}>{abiItem.name}:&nbsp;{resFormatted}{isAddress && <CopyIcon width={24} onClick={handleCopy} cursor='pointer' />}</Text>
    )
  })

  const writeFunctions = abi.filter((abiItem) => abiItem.stateMutability === 'nonpayable' || abiItem.stateMutability === 'payable').map((abiItem) => {

    const handleCopy = () => {
      navigator.clipboard.writeText(contractData[abiItem.name!])
      alert('Copied address to clipboard: ' + contractData[abiItem.name!])
    }

    const isAddress = contractData[abiItem.name!]?.includes('0x')
    const resFormatted = isAddress ? formatAddress(contractData[abiItem.name!]) : contractData[abiItem.name!]

    if (abiItem.inputs && abiItem.inputs.length !== 0) {
      return (
        <Accordion key={abiItem.name} header={abiItem.name}>
          <Form onSubmit={(e) => handleSend(e, abiItem.name!)}>
            {abiItem.inputs.map((abiInput, index) => {
              return <Input key={abiInput.name + `${index}`} label={abiInput.name} name={abiInput.name} placeholder={abiInput.type} />
            })}
            <Button>Send</Button>
            {contractData[abiItem.name!] && <Text variant='s' style={{ maxWidth: '450px', wordBreak: 'break-word', display: 'flex', alignItems: 'center' }}>Tx Hash: {resFormatted}<CopyIcon width={24} onClick={handleCopy} cursor='pointer' /></Text>}
          </Form>
        </Accordion>
      )
    }

    return (
      <Text variant='s' key={abiItem.name}>{abiItem.name}:</Text>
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