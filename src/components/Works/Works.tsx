import React from 'react'
import styled from 'styled-components'
import { Blur } from '../Blur'
import Button from '../Button'

const StyledWorks = styled.div`
  padding: 0 3rem;
  display: flex;
  height: 90vh;
  margin-top: 4rem;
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

const Right = styled.div`
  position: relative;
`

const MainCircle = styled.div`
  left: 9rem;
  position: relative;
  width: 18rem;
  height: 18rem;
  border-radius: 100%;
  box-shadow: var(--smboxShadow);
  top: 2rem;
  background: white;

  & > * {
    position: absolute;
  }

  & > :nth-child(1) {
    top: 6rem;
    left: -3rem;
  }

  & > :nth-child(2) {
    top: -3rem;
    left: 5rem;
  }

  & > :nth-child(3) {
    top: 6rem;
    left: 5rem;
  }

  & > :nth-child(4) {
    top: 15rem;
    left: 5rem;
  }

  & > :nth-child(5) {
    top: 6rem;
    left: 13rem;
  }
`

const SecondaryCircle = styled.div`
  width: 6rem;
  height: 6rem;
  position: absolute;
  border-radius: 100%;
  border: 5px solid #ebebeb;
  display: flex;
  align-items: center;
  justify-content: center;
  background: none;
  box-shadow: var(--smboxShadow);
  background: white;

  & > img {
    transform: scale(0.6);
  }
`

const BackCircle = styled.div`
  position: absolute;
  height: 13rem;
  width: 13rem;
  border-radius: 100%;
  z-index: -1;
`

const Works = () => {
  return (
    <StyledWorks>
      <Awesome>
        <span>Works for All these</span>
        <span>Brands {'&'} Clients</span>
        <span>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Mollitia placeat, animi hic voluptatum,
          <br /> nihil excepturi possimus doloribus. Itaque, eum?
        </span>
        <Button style={{ maxWidth: '12rem', marginTop: '1rem' }}>Hire me</Button>
        <Blur style={{ background: '#ABF1FF94' }} />
      </Awesome>
      <Right>
        <MainCircle>
          <SecondaryCircle>
            <img src="img/upwork.png" alt="Upwork" />
          </SecondaryCircle>
          <SecondaryCircle>
            <img src="img/fiverr.png" alt="Fiverr" />
          </SecondaryCircle>
          <SecondaryCircle>
            <img src="img/amazon.png" alt="Amazon" />
          </SecondaryCircle>
          <SecondaryCircle>
            <img src="img/shopify.png" alt="Shopify" />
          </SecondaryCircle>
          <SecondaryCircle>
            <img src="img/facebook.png" alt="Facebook" />
          </SecondaryCircle>
        </MainCircle>
        <BackCircle style={{ background: "#1949B8", left: '18rem', top: '0' }}></BackCircle>
        <BackCircle style={{ background: "#f5c32c", left: '18rem', top: '8rem' }}></BackCircle>
      </Right>
    </StyledWorks>
  )
}

export default Works