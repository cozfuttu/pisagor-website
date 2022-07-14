import React from 'react'
import styled from 'styled-components'
import { Blur } from '../Blur'
import Button from '../Button'
import { Card } from '../Card'

const StyledServices = styled.div`
  padding: 0 3rem 0 3rem;
  display: flex;
  height: 90vh;
  margin-bottom: 8rem;
  margin-top: 9rem;
`

const Awesome = styled.div`
  display: flex;
  flex-direction: column;

  & > :nth-child(1) {
    color: var(--black);
    font-size: 2.5rem;
    font-weight: bold;
  }

  & > :nth-child(2) {
    color: var(--orange);
    font-size: 2.5rem;
    font-weight: bold;
  }

  & > :nth-child(3) {
    color: var(--gray);
    font-size: 14px;
    margin-top: 1rem;
  }
`

const Cards = styled.div`
  position: relative;

  & > * {
    position: absolute;
  }
`

const Services = () => {
  return (
    <StyledServices>
      <Awesome>
        <span>My Awesome</span>
        <span>services</span>
        <span>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Mollitia placeat, animi hic voluptatum,
          <br /> nihil excepturi possimus doloribus. Itaque, eum?
        </span>
        <a href="/resume.pdf" download style={{ textDecoration: 'none' }}>
          <Button style={{ maxWidth: '12rem', marginTop: '1rem' }}>Download CV</Button>
        </a>
        <Blur style={{ background: '#ABF1FF94' }} />
      </Awesome>
      <Cards>

        <div style={{ left: '14rem' }}>
          <Card emoji="heartemoji" heading="Design" details="Figma, Photoshop" />
        </div>

        <div style={{ top: '12rem', left: '-4rem' }}>
          <Card emoji="glasses" heading="Developer" details="Solidity, HTML, CSS, JavaScript, React, Python" />
        </div>

        <div style={{ top: '19rem', left: '12rem' }}>
          <Card emoji="humble" heading="Blockchain" details="ERC20, ERC721, Reentrancy, Security" />
        </div>

        <Blur style={{ background: "var(--purple)", left: '-36rem', top: '10rem' }} />
        <Blur style={{ background: "var(--blueCard)", left: '10rem', top: '5rem' }} />
      </Cards>
    </StyledServices>
  )
}

export default Services