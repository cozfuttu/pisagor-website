import React from 'react'
import styled from 'styled-components'
import Button from '../Button'

const Wrapper = styled.nav`
  display: flex;
  justify-content: space-between;
`

const Left = styled.div`
  align-items: center;
  display: flex;
  gap: 2rem;
`

const Name = styled.div`
  font-size: 1.3rem;
  font-weight: bold;
`

const NavList = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 400;
  gap: 3rem;
`

const NavItem = styled.div`
  display: flex;
  gap: 2rem;

  :hover {
    cursor: pointer;
    color: var(--orange);
  }
`

const Navbar = () => {
  return (
    <Wrapper>
      <Left>
        <Name>Pisagor</Name>
        <span>{'<'}Toggle btn{'/>'}</span>
      </Left>
      <NavList>
        <NavItem>Home</NavItem>
        <NavItem>Services</NavItem>
        <NavItem>Deploy Your ERC20</NavItem>
        <NavItem>Portfolio</NavItem>
        <NavItem>About Me</NavItem>
      </NavList>
      <Button style={{ marginLeft: '1rem' }}>Contact</Button>
    </Wrapper>
  )
}

export default Navbar