import { Web3ReactProvider } from "@web3-react/core"
import Web3 from 'web3'
import ModalContext from "components/context/modalContext"
import ThemeProvider from "components/context/themeContext"
import { GlobalStyle, Loader } from "components"
import { BrowserRouter } from "react-router-dom"

const getLibrary = (provider: any) => new Web3(provider)

const Providers = ({ children }) => {
  return (
    <BrowserRouter>
      <Web3ReactProvider getLibrary={getLibrary}>
        <ThemeProvider>
          <ModalContext>
            <GlobalStyle />
            {children}
          </ModalContext>
        </ThemeProvider>
      </Web3ReactProvider>
    </BrowserRouter>
  )
}

export default Providers