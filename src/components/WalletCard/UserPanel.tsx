import { Link } from 'components/Link'
import { Text } from 'components/Text'
import React from 'react'
import styled from 'styled-components'

const StyledPanel = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 400px;
  max-width: 70%;
  min-height: 300px;
  background: ${p => p.theme.colors.bodyBackgroundColor};
  border-image: ${p => p.theme.gradients.primaryGradient} 1;
  border-style: solid;
  border-radius: 8px;
  gap: 2.4rem;
  padding: 24px;
  z-index: 100;
`

const Body = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  justify-content: flex-start;
  align-items: flex-start;
`

interface Props {
  onDismiss: () => void
}

const UserPanel: React.FC<Props> = ({ onDismiss }) => {
  return (
    <StyledPanel>
      <Text>Panel</Text>
      <Body>
        <Text>Contracts</Text>
        <Link to="/contracts/0x56783402186" onClick={onDismiss}>0x56783402186</Link>
      </Body>
    </StyledPanel>
  )
}

export default UserPanel