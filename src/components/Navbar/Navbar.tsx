import React, { useState, useContext } from 'react'
import styled, { ThemeContext } from 'styled-components'
import { useLocation } from 'react-router-dom'
import { Link } from 'components/Link'
import { Button } from '../Button'
import { Toggle } from 'components/Toggle'

const HeaderWrapper = styled.header`
  max-width: 85%;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.6rem;
`

const Menu = styled.nav<{ isOpen: boolean }>`
  @media (max-width: 48rem) {
    display: block;
    position: absolute;
    right: -20rem;
    top: -20rem;
    background-color: #000066;
    border-radius: 50%;
    overflow: hidden;
    width: ${p => p.isOpen ? '150vw' : '0'};
    height: ${p => p.isOpen ? '150vh' : '0'};
    transition: all 600ms linear;
    z-index: 9;
  }
`

const MobileMenuContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 4.8rem;

  @media (max-width: 64rem) {
    gap: 2.4rem;
  }

  @media (max-width: 48rem) {
    z-index: 12;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 200px;
    flex-direction: column;
  }
`

const Logo = styled.div`
  display: flex;
  align-items: center;
`

const MobileMenuIcon = styled.div`
  display: none;

  @media (max-width: 48rem) {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    width: 3.2rem;
    height: 3.2rem;
    padding: 0.5rem;
    z-index: 10;
  }

  & > div {
    height: 3px;
    background: #fffc;
    width: 100%;
  }
`

const ContactButtonContainer = styled.div`
  @media (max-width: 48rem) {
    display: none;
  }
`

const Navbar: React.FC = () => {
  const { pathname } = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const { colors, setTheme } = useContext(ThemeContext)

  return (
    <HeaderWrapper>
      <Logo>
        <img src="newimg/pisagor_logo.webp" alt="Pisagor Logo" style={{ width: '10rem' }} />
        <Toggle isActive={colors.id === 'dark'} onToggle={setTheme} />
      </Logo>
      <Menu isOpen={menuOpen}>
        <MobileMenuContainer>
          <Link to="/" isActive={pathname === '/'}>
            Home
          </Link>
          <Link to="/services" isActive={pathname === '/services'}>
            Services
          </Link>
          <Link to="/projects" isActive={pathname === '/projects'}>
            Projects
          </Link>
          <Link to="/about" isActive={pathname === '/about'}>
            About Us
          </Link>
        </MobileMenuContainer>
      </Menu>
      <ContactButtonContainer>
        <Button>Contact</Button>
      </ContactButtonContainer>
      <MobileMenuIcon onClick={() => setMenuOpen((prev) => !prev)}>
        <div />
        <div />
        <div />
      </MobileMenuIcon>
    </HeaderWrapper>
  )
}

export default Navbar