import { Flex, Layout, Text } from 'components'
import { GlobalColors } from 'components/Theme/types'
import React from 'react'
import styled from 'styled-components'

const Container = styled(Flex) <{ borderColor: keyof GlobalColors }>`
  justify-content: space-between;
  align-items: stretch;
  border: 4px solid ${p => p.theme.colors[p.borderColor]};
  width: 100%;
  padding: 2.4rem;
  gap: 10%;
  
  & > img {
    height: 30rem;
    object-fit: contain;
    margin: 3rem;
  }

  ${p => p.theme.mediaQueries.l} {
    flex-direction: column;
  }
`

const About: React.FC = () => {
  return (
    <Layout style={{ flexDirection: 'column', alignItems: 'center' }}>

      <Container borderColor='primary'>
        <Flex flexDirection='column' justifyContent='space-between'>
          <Text variant="l" color='primary' bold>Who we are?- The ones you can <b>truly</b> count on delivering jobs that requested.</Text>
          <Text>Pisagor Development is a leading enterprise Blockchain development and consulting firm.</Text>
          <Text>The foundation of Pisagor Development dates back to late summer of 2019. Since then, our journey began to bring security
            and efficiency to projects with highly skilled and experienced team. </Text>
        </Flex>
        <img src="img/about1.jpg" alt="A man holding a hologram" />
      </Container>

      <Container borderColor='secondary'>
        <img src="img/about2.jpg" alt="A secure blockchain network" />
        <Flex flexDirection='column' justifyContent='space-between'>
          <Text variant="l" color='primary' bold>We would like to <b>Blockchainize</b> existing projects or create one due to your request.</Text>
          <Text>One key is for all this: <b>Trust.</b></Text>
          <Text>With experiences on countless %100 audited projects
            We are the ones you can trust.   We understand your business processes and give you needed advices due to sake of your project and believe us.</Text>
        </Flex>
      </Container>

    </Layout>
  )
}

export default About