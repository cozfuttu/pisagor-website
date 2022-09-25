import { useWeb3React } from '@web3-react/core'
import { Button } from 'components/Button'
import { ModalContext } from 'components/context/modalContext'
import { formatAddress } from 'components/helpers/addressHelpers'
import ConnectModal from 'components/WalletCard/ConnectModal'
import UserPanel from 'components/WalletCard/UserPanel'
import React, { useContext, useCallback, ButtonHTMLAttributes } from 'react'

const ConnectButton: React.FC<ButtonHTMLAttributes<HTMLButtonElement>> = ({ ...props }) => {
  const { account } = useWeb3React()
  const { handleShow, handleHide } = useContext(ModalContext)

  const showConnectModal = useCallback(() => {
    handleShow({ customModal: <ConnectModal onDismiss={handleHide} /> })
  }, [handleShow, handleHide])

  const showUserPanel = useCallback(() => {
    handleShow({ customModal: <UserPanel onDismiss={handleHide} /> })
  }, [handleShow, handleHide])

  return (
    <Button variant='secondary' onClick={account ? showUserPanel : showConnectModal} {...props}>{account ? formatAddress(account) : 'Connect'}</Button>
  )
}

export default ConnectButton