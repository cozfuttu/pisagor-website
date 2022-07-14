import React from 'react'
import styled from 'styled-components'
import { Blur } from '../Blur'
import Button from '../Button'
import FloatingDiv from '../FloatingDiv'

const HeroSection = styled.section`
  display: flex;
  justify-content: space-between;
  max-width: 70rem;
  margin: 6rem auto;
`

const Left = styled.div`
  display: flex;
  flex-direction: column;
  position: relative;
  gap: 2rem;
`

const Right = styled.div`
  position: relative;
  flex: 1;

  & > * {
    position: absolute;
  }

  &>:nth-child(1) {
    transform: scale(0.69);
    left: -15%;
    top: -9%;
  }

  &>:nth-child(2) {
    transform: scale(0.67);
    left: -3rem;
    top: -4.6rem;
  }

  &>:nth-child(3) {
    left: -30%;
    top: -65%;
    transform: scale(0.4);
  }

  &>:nth-child(4) {
    transform: scale(0.6);
    top: -19%;
    left: -24%;
    border-radius: 50%;
    padding: 0;
  }
`

const Name = styled.div`
  display: flex;
  flex-direction: column;

  & > :nth-child(1) {
    color: var(--black);
    font-weight: bold;
    font-size: 3rem;

    span {
    color: var(--orange);
    font-weight: bold;
    font-size: 3rem;
  }

  }

  & > :nth-child(2) {
    color: var(--gray);
    font-weight: 100;
    font-size: 2rem;

    span {
      color: var(--gray);
      font-weight: 100;
      font-size: 2rem;
    }
  }
`

const HireButton = styled(Button)`
  width: 8rem;
  height: 2rem;
`

const Icons = styled.div`
  margin-top: 3rem;
  display: flex;
  gap: 0;
`

const Icon = styled.img`
  transform: scale(0.5);
  transition: all 100ms linear;

  &:hover { 
    cursor: pointer;
    transform: scale(0.6);
   }
`

const Hero = () => {
  return (
    <HeroSection>
      <Left>
        <Name>
          <span>Hi, I am <span>Pisagor,</span></span>
          <span>&emsp; your <span> Fullstack <span style={{ color: 'var(--orange)' }}>Blockchain</span> Developer</span></span>
        </Name>
        <HireButton>Hire me!</HireButton>
        <Icons>
          <a href="https://www.google.com" target="_blank"> <Icon src="img/github.png" alt="Github Icon" /></a>
          <a href="https://www.google.com" target="_blank"> <Icon src="img/linkedin.png" /></a>
          <a href="https://www.google.com" target="_blank"> <Icon src="img/instagram.png" /></a>
        </Icons>
      </Left>
      <Right>
        <img src="img/Vector1.png" />
        <img src="img/Vector2.png" />
        <img src="img/pisagor_logo.png" />
        <img src="img/thumbup.png" />
        <img src="img/glassesemoji.png" />
        <div style={{ top: '-4%', left: '68%' }}>
          <FloatingDiv image='img/crown.png' text1='Web' text2='Developer' />
        </div>
        <div style={{ top: '18rem', left: '0' }}>
          <FloatingDiv image='img/thumbup.png' text1='Best Blockchain' text2='Developer Award' />
        </div>
        <Blur style={{ background: 'rgb(238, 210, 255)' }} />
        <Blur style={{ background: '#c1f5ff', top: '11rem', width: '21rem', height: '11rem', left: '-9rem' }} />
      </Right>
    </HeroSection>
  )
}

export default Hero