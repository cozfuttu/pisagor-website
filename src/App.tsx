import React, { lazy, Suspense, useState } from 'react';
import { ThemeProvider } from 'styled-components';
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";
import { PisagorTheme, darkThemeConfig, lightThemeConfig, GlobalStyle } from 'components';
import { Loader } from 'components/Loader';
import ModalContext from 'components/context/modalContext';

const Home = lazy(() => import('./views/Home'))
const Services = lazy(() => import('./views/Services'))
const Projects = lazy(() => import('./views/Projects'))
const About = lazy(() => import('./views/About'))
const Contact = lazy(() => import('./views/Contact'))
const Deploy = lazy(() => import('./views/DeployERC20'))

const App = () => {
  const [theme, setTheme] = useState<PisagorTheme>(darkThemeConfig)

  const themeProp = {
    ...theme, setTheme: () => {
      setTheme(s => s.colors.id === 'dark' ? lightThemeConfig : darkThemeConfig)
    }
  }

  return (
    <ThemeProvider theme={themeProp}>
      <ModalContext>
        <GlobalStyle />
        <BrowserRouter>
          <Suspense fallback={<Loader />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/services" element={<Services />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/deploy" element={<Deploy />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </ModalContext>
    </ThemeProvider>
  );
}

export default App;
