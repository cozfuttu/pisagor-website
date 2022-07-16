import React, { lazy, Suspense, useState } from 'react';
import { createGlobalStyle, ThemeProvider } from 'styled-components';
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";
import { PisagorTheme, darkThemeConfig, lightThemeConfig } from 'components';

const GlobalStyle = createGlobalStyle`
  * {
    box-sizing: border-box;
    font-family: 'Inter', sans-serif;
  }
  html {
    font-size: 62.5%; // 1rem = 10px
  }
  body {
    background: ${p => p.theme.colors.bodyBackgroundColor};
    margin: 0;
    padding: 0;
    min-height: 100vh;
    color: ${p => p.theme.colors.text}
  }
`

const Home = lazy(() => import('./views/Home'))
const Services = lazy(() => import('./views/Services'))

const App = () => {
  const [theme, setTheme] = useState<PisagorTheme>(darkThemeConfig)

  return (
    <ThemeProvider theme={{
      ...theme, setTheme: () => {
        setTheme(s => s.colors.id === 'dark' ? lightThemeConfig : darkThemeConfig)
      }
    }}>
      <GlobalStyle />
      <BrowserRouter>
        <Suspense fallback={<h1>Loading...</h1>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/projects" element={<Services />} />
            <Route path="/about" element={<Services />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
