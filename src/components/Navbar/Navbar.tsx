import React, { useState, useContext } from 'react'
import styled, { ThemeContext } from 'styled-components'
import { useLocation } from 'react-router-dom'
import { Link } from 'components/Link'
import { Button } from '../Button'
import { Toggle } from 'components/Toggle'
import { Text } from 'components/Text'
import ConnectButton from './ConnectButton'
import { MoonIcon, SunIcon } from 'components/Svg/icons'

const HeaderWrapper = styled.header`
  max-width: 85%;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.6rem;
`

const Menu = styled.nav<{ isOpen: boolean }>`
  ${p => p.theme.mediaQueries.m} {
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

const MenuContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 4.8rem;

  ${p => p.theme.mediaQueries.l} {
    gap: 2.4rem;
  }

  // MOBILE
  ${p => p.theme.mediaQueries.m} {
    z-index: 12;
    position: absolute;
    top: 50vh;
    left: 50vw;
    flex-direction: column;
  }
`

const Logo = styled.div`
  display: flex;
  align-items: center;
  gap: 2rem;
`

const MobileMenuIcon = styled.div`
  display: none;

  ${p => p.theme.mediaQueries.m} {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    height: 3.2rem;
    padding: 0.5rem;
    z-index: 10;
  }

  & > div {
    height: 3px;
    background: #fffc;
    width: 3.2rem;
  }
`

const ContactButtonContainer = styled.div`
  display: flex;
  gap: 2.4rem;
  ${p => p.theme.mediaQueries.m} {
    display: none;
  }
`

const LogoText = styled(Text)`
  font-size: ${p => p.theme.fontSizes.header}rem;
  ${p => p.theme.mediaQueries.m} {
    display: none;
  }
`

const OnlyMobile = styled.div`
  display: none;
  ${p => p.theme.mediaQueries.m} {
    display: block;
  }
`

const Navbar: React.FC = () => {
  const { pathname } = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const { colors, setTheme } = useContext(ThemeContext)

  return (
    <HeaderWrapper>
      <Logo>
        <Link to="/">
          <img src="/img/pisagor_logo.webp" alt="Pisagor Logo" style={{ height: '10rem' }} />
        </Link>
        <LogoText color='primary'>Pisagor</LogoText>
        {colors.id === 'dark' ? <MoonIcon onClick={setTheme} width={48} /> : <SunIcon onClick={setTheme} width={48} />}
      </Logo>
      <Menu isOpen={menuOpen}>
        <MenuContainer>
          <Link to="/" isActive={pathname === '/'}>
            Home
          </Link>
          <Link to="/services" isActive={pathname === '/services'}>
            Services
          </Link>
          <Link to="/projects" isActive={pathname === '/projects'}>
            Projects
          </Link>
          <Link to="/deploy" isActive={pathname === '/deploy'}>
            Deploy
          </Link>
          <Link to="/about" isActive={pathname === '/about'}>
            About Us
          </Link>
        </MenuContainer>
      </Menu>
      <OnlyMobile>
        <ConnectButton />
      </OnlyMobile>
      <ContactButtonContainer>
        <Link to="/contact"><Button>Contact</Button></Link>
        <ConnectButton style={{ width: '100%' }} />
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