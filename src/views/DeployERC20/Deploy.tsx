import { Button, Flex, Form, Input, Layout, Text, Divider, Accordion, Checkbox } from 'components'
import useBreakpoints from 'hooks/useBreakpoints'
import React, { BaseSyntheticEvent, ChangeEvent, useState } from 'react'

const initialInputState = {
  name: "",
  symbol: "",
  transferTax: false,
  transferTaxPercentage: 0,
  whitelisting: false,
  antiWhale: false,
  antiWhalePercentage: 0,
  limitedSupply: false,
  limitedSupplyAmount: 0,
}

const Deploy: React.FC = () => {
  const { isM } = useBreakpoints()

  const [inputState, setInputState] = useState(initialInputState)
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const state = e.target.type === "checkbox" ? e.target.checked : e.target.value
    setInputState({
      ...inputState,
      [e.target.name]: state
    })
  }

  const handleSubmit = (e: BaseSyntheticEvent) => {
    e.preventDefault()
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
            {inputState.transferTax && <Input small label="Percentage" name="transferTaxPercentage" onChange={handleChange} />}
          </Flex>
          <Checkbox label='Whitelisting?' name="whitelisting" onChange={handleChange} checked={inputState.whitelisting} />
          <Flex alignItems='center' gap={2}>
            <Checkbox label='Anti-Whale?' name="antiWhale" onChange={handleChange} checked={inputState.antiWhale} />
            {inputState.antiWhale && <Input small label="Percentage" name="antiWhalePercentage" onChange={handleChange} />}
          </Flex>
          <Flex alignItems='center' gap={2}>
            <Checkbox label='Limited Supply?' name="limitedSupply" onChange={handleChange} checked={inputState.limitedSupply} />
            {inputState.limitedSupply && <Input small label="Max Supply" name="limitedSupplyAmount" onChange={handleChange} />}
          </Flex>
        </Accordion>
        <Button variant='primary' type="submit">Deploy</Button>
      </Form>
    </Layout>
  )
}

export default Deploy