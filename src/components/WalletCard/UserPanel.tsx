import formatAddress from 'components/helpers/formatAddress'
import { Link } from 'components/Link'
import { StyledModal } from 'components/Modal'
import { Text } from 'components/Text'
import { getDeployedContracts } from 'helpers/contractHelpers'
import React from 'react'
import styled from 'styled-components'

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
  const contracts = getDeployedContracts()
  return (
    <StyledModal>
      <Text>Panel</Text>
      <Body>
        <Text>Contracts</Text>
        {contracts ? contracts.map((contract) => <Link key={contract} to={`/contracts/${contract}`}>{formatAddress(contract)}</Link>) : <Text>You don't have any contracts deployed.</Text>}
      </Body>
    </StyledModal>
  )
}

export default UserPanel