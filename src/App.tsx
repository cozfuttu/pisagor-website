import React, { lazy, Suspense, useState } from 'react';
import { createGlobalStyle, ThemeProvider } from 'styled-components';
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";
import { PisagorTheme, darkThemeConfig, lightThemeConfig } from 'components';
import { Loader } from 'components/Loader';
import ModalContext from 'context/modalContext';

const GlobalStyle = createGlobalStyle`
  * {
    box-sizing: border-box;
    font-family: 'Inter', sans-serif;
  }
  html {
    font-size: 62.5%; // 1rem = 10px
    
    ${p => p.theme.mediaQueries.xl} {
      font-size: 50%; // 1rem = 8px
    }

    ${p => p.theme.mediaQueries.m} {
      font-size: 37.5%; // 1rem = 6px
    }
  }
  body {
    background: ${p => p.theme.colors.bodyBackgroundColor};
    margin: 0;
    padding: 0;
    min-height: 100vh;
    color: ${p => p.theme.colors.text};
  }
  
  #root {
    min-height: 100vh;
  }
`

const Home = lazy(() => import('./views/Home'))
const Services = lazy(() => import('./views/Services'))
const Projects = lazy(() => import('./views/Projects'))
const About = lazy(() => import('./views/About'))
const Contact = lazy(() => import('./views/Contact'))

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
            </Routes>
          </Suspense>
        </BrowserRouter>
      </ModalContext>
    </ThemeProvider>
  );
}

export default App;
