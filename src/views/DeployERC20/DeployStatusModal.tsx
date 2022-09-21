import { StyledModal, Text } from 'components'
import React from 'react'
import { Triangle } from 'react-loader-spinner'

interface Props {
  status: string
}

const DeployStatusModal: React.FC<Props> = ({ status }) => {
  if (status === 'pending') {
    return (
      <StyledModal style={{ justifyContent: 'center' }}>
        <Triangle color="#3681AA" />
        <Text>Verifying Contract...</Text>
      </StyledModal>
    )
  }

  return (
    <StyledModal style={{ justifyContent: 'center' }}>
      <Text>Verify Successful!</Text>
    </StyledModal>
  )
}

export default DeployStatusModal