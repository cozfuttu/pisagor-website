import { useWeb3React } from '@web3-react/core'
import { Button, Flex, Form, Input, Layout, Text, Divider, Accordion, Checkbox, Counter, Link } from 'components'
import { addDeployedContract, createContract, getVerifyStatus, verifyContract } from 'helpers/contractHelpers'
import useBreakpoints from 'hooks/useBreakpoints'
import React, { BaseSyntheticEvent, ChangeEvent, useEffect, useState } from 'react'
import { ContractProps } from 'types/ContractProps'
import Web3 from 'web3'

const initialInputState: ContractProps = {
  name: "",
  symbol: "",
  transferTax: false,
  transferTaxPercentage: '0',
  whitelisting: false,
  antiWhale: false,
  antiWhalePercentage: '0',
  limitedSupply: false,
  limitedSupplyAmount: '0',
}

const Deploy: React.FC = () => {
  const { isM } = useBreakpoints()
  const { account, library, chainId } = useWeb3React<Web3>()

  const [inputState, setInputState] = useState<ContractProps>(initialInputState)
  const [deployState, setDeployState] = useState('')
  const [verifiedContractAddress, setVerifiedContractAddress] = useState('')

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const state = e.target.type === "checkbox" ? e.target.checked : e.target.value

    if (e.target.name === "transferTaxPercentage" || e.target.name === "antiWhalePercentage") {
      if (parseInt(e.target.value) > 100 || parseInt(e.target.value) < 0) return;
    }

    setInputState({
      ...inputState,
      [e.target.name]: state
    })
  }

  const handleSubmit = async (e: BaseSyntheticEvent) => {
    e.preventDefault()
    if (account && library && chainId) {

      // CREATING THE SOL FILE IN THE BACKEND
      const { bytecode, abi } = await createContract(inputState, account)
      const contract = new library.eth.Contract(abi)

      // DEPLOYING THE CONTRACT WITH BYTECODE
      const deployResult = await contract.deploy({ data: bytecode }).send({ from: account }, (err, res) => {
        if (err) console.log('an error occured while deploying: ', err)
        else return res
      })
        .on('confirmation', async (confirmationNumber, receipt) => {
          // WAITING UNTIL TRANSACTION STATUS IS SUCCESSFUL
          if (confirmationNumber === 5) {
            // VERIFYING THE CONTRACT
            const verifyResult = await verifyContract(receipt.contractAddress!, chainId, account, inputState.name)
            console.log('verifyResult: ', verifyResult)
            setDeployState('Verify Successful!')
            setVerifiedContractAddress(receipt.contractAddress!)
          }
        })

      setDeployState('Deployed successfully, awaiting verify... (Estimated time: 60 seconds)')

      // SAVING THE CONTRACT ADDRESS TO LOCAL STORAGE
      addDeployedContract(deployResult.options.address, chainId)

      // SAVING THE CONTRACT TO FIREBASE
      /*       addContractToUser(result.options.address, account)
            addContract(result.options.address, inputState) */
    }
  }

  return (
    <Layout style={{ flexDirection: isM ? 'column' : 'row', alignItems: 'center', justifyContent: 'center', maxHeight: 'initial' }}>
      <Flex flexDirection='column' justifyContent='space-between' flex={1} style={{ maxWidth: '50%', minWidth: '330px' }} gap={2}>
        <Text variant='xl' color='primary' bold>Deploy your own ERC20 Contract!</Text>
        <Text fontSize={4.8} color='primary'>Let's do it.</Text>
        <Text>Pisagor Development is a leading enterprise Blockchain development and consulting firm.</Text>
        <Text>The foundation of Pisagor Development dates back to late summer of 2019. Since then, our journey began to bring security
          and efficiency to projects with highly skilled and experienced team. </Text>
      </Flex>
      <Divider vertical={!isM} fullWidth={isM} />
      <Form onSubmit={handleSubmit} /* action="https://formsubmit.co/e0be9defe942066c213071f250852188" method="POST" */>
        <Input label="Name *" name="name" id="name" placeholder='Pisagor Token' onChange={handleChange} value={inputState.name} required />
        <Input label="Symbol *" name="symbol" id="symbol" placeholder='PISA' onChange={handleChange} value={inputState.symbol} required />
        <Accordion header='Advanced Options'>
          <Flex alignItems='center' gap={2}>
            <Checkbox label="Transfer Tax?" name="transferTax" onChange={handleChange} checked={inputState.transferTax} />
            {inputState.transferTax && <Counter small label="Percentage" name="transferTaxPercentage" onChange={handleChange} value={parseInt(inputState.transferTaxPercentage)} setValue={setInputState} style={{ textAlign: 'center' }} />}
          </Flex>
          <Checkbox label='Whitelisting?' name="whitelisting" onChange={handleChange} checked={inputState.whitelisting} />
          <Flex alignItems='center' gap={2}>
            <Checkbox label='Anti-Whale?' name="antiWhale" onChange={handleChange} checked={inputState.antiWhale} />
            {inputState.antiWhale && <Counter small label="Percentage" name="antiWhalePercentage" onChange={handleChange} value={parseInt(inputState.antiWhalePercentage)} setValue={setInputState} style={{ textAlign: 'center' }} />}
          </Flex>
          <Flex alignItems='center' gap={2}>
            <Checkbox label='Limited Supply?' name="limitedSupply" onChange={handleChange} checked={inputState.limitedSupply} />
            {inputState.limitedSupply && <Input type="number" small label="Max Supply" name="limitedSupplyAmount" onChange={handleChange} value={inputState.limitedSupplyAmount} style={{ textAlign: 'center' }} />}
          </Flex>
        </Accordion>
        <Button variant='primary' type="submit">Deploy</Button>
        {deployState && <Text variant='s'>{deployState}</Text>}
        {verifiedContractAddress && <Link to={`/contracts/${verifiedContractAddress}`} style={{ fontSize: '2.4rem' }}>Go to my panel</Link>}
      </Form>
    </Layout>
  )
}

export default Deploy