import { Divider, Flex, Layout, Text } from 'components'
import { ProgressCircle } from 'components/ProgressCircle'
import useBreakpoints from 'hooks/useBreakpoints'
import React from 'react'
import Cards from './Cards'

const Services: React.FC = () => {
  const { isXl } = useBreakpoints()
  return (
    <Layout style={{ flexDirection: isXl ? 'column' : 'row', maxHeight: 'initial' }}>
      <Flex flexDirection='column' flex={1} justifyContent='space-between'>
        <Text variant='xl' color='primary' bold>Blockchain Services {'&'} <b>Solutions</b></Text>
        <Divider />
        <Text>Whether you are newcomer to blockchain and build from scratch or a multi-national corporation looking for growth, consulting or transformation, we deliver Pisagor Blockchain Services and flawless solutions to your business competently.</Text>
        <Text>We are excited to serve you! Fill out the contact form and consult our team. We will assist you in all aspects and make ready made custom blockchain applications to improve your business.</Text>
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