import React from 'react'
import { Layout, Text, Flex, Button, Divider, Circle, Link } from 'components'
import styled from 'styled-components'

const ImageContainer = styled.div`
  position: relative;

  ${p => p.theme.mediaQueries.m} {
    display: none;
  }

  & > img {
    max-width: 100%;
  }
`

const CircleContainer = styled.div`
  position: absolute;
`

const ButtonContainer = styled(Flex)`
  gap: 2.4rem;
  ${p => p.theme.mediaQueries.m} {
    flex-direction: column;
    align-items: center;
    margin-top: 2rem;
  }
`

const Home: React.FC = () => {
  return (
    <Layout>
      <Flex flexDirection='column' justifyContent='space-between' flex={1} gap={3}>
        <Text variant='xl' color='primary' bold>Web3 Experience With <b>Pisagor Development</b></Text>
        <Text>Discover and design Web3 project for your own <b>desire</b> and Implement with our highly customizable and experienced Development team. Welcome to <b>Pisagor</b>, This is where we help you to reach your Web3 Projects.</Text>
        <Divider fullWidth />
        <Text>Because we do <i>everything about blockchain</i></Text>
        <ButtonContainer>
          <Link to="/contact"><Button variant='primary'>Contact Us</Button></Link>
          <Link to="/deploy"><Button variant='secondary'>Deploy Your ERC20</Button></Link>
        </ButtonContainer>
      </Flex>
      <ImageContainer>
        <img src="img/homeAnimation.gif" alt="Blockchain Animation" style={{ objectFit: 'contain' }} />

        {/*         <CircleContainer style={{ top: '15.5%', left: '16.6%' }}>
          <Circle backgroundColor='primary' />
        </CircleContainer>

        <CircleContainer style={{ top: '43%', left: '-3%' }}>
          <Circle backgroundColor='secondary' />
        </CircleContainer>

        <CircleContainer style={{ bottom: '10%', right: '5%' }}>
          <Circle backgroundColor='primary' />
        </CircleContainer>

        <CircleContainer style={{ top: '9%', right: '2%' }}>
          <Circle backgroundColor='secondary' />
        </CircleContainer> */}
      </ImageContainer>

      <CircleContainer style={{ top: '10%', left: '-3%' }}>
        <Circle backgroundColor='primary' />
      </CircleContainer>

      <CircleContainer style={{ top: '10%', left: '-3%' }}>
        <Circle backgroundColor='primary' />
      </CircleContainer>
    </Layout>
  )
}

export default Home