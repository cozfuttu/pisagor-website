import { Divider, Flex, Layout, Text } from 'components'
import { ProgressCircle } from 'components/ProgressCircle'
import useBreakpoints from 'hooks/useBreakpoints'
import React from 'react'
import Cards from './Cards'

const Services: React.FC = () => {
  const { isXl, isL } = useBreakpoints()
  return (
    <Layout style={{ flexDirection: isXl ? 'column' : 'row', maxHeight: 'initial' }}>
      <Flex flexDirection='column' flex={1} justifyContent='space-between'>
        <Text variant='xl' color='primary' bold>Blockchain Services {'&'} <b>Solutions</b></Text>
        <Divider />
        <Text>No idea how to build web3 environment?-We’ll build one for you. We currently have the most proficient blockchain developers in our team, so we’ll build the experience you <b>exactly</b> want.</Text>
        <Text>No idea how to build web3 environment?-We’ll build one for you. We currently have the most proficient blockchain developers in our team, so we’ll build the experience you <b>exactly</b> want.</Text>
        {!isXl && <Flex justifyContent='space-between' flexWrap="wrap" alignItems="center">
          <ProgressCircle number={5} textTop='years' textBottom='Experience' />
          <ProgressCircle number={20} textTop='completed' textBottom='Projects' />
          <ProgressCircle number={2} textTop='companies' textBottom='Worked' />
        </Flex>}
      </Flex>
      <Cards />
    </Layout>
  )
}

export default Services