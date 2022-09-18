import React, { lazy, Suspense, useEffect } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";
import { GlobalStyle } from 'components';
import { Loader } from 'components/Loader';
import ModalContext from 'components/context/modalContext';
import ThemeProvider from 'components/context/themeContext';
import initializeFirebase from 'helpers/initializeFirebase';

const Home = lazy(() => import('./views/Home'))
const Services = lazy(() => import('./views/Services'))
const Projects = lazy(() => import('./views/Projects'))
const About = lazy(() => import('./views/About'))
const Contact = lazy(() => import('./views/Contact'))
const Deploy = lazy(() => import('./views/DeployERC20'))

const App = () => {

  useEffect(() => {
    initializeFirebase()
  }, [])

  return (
    <ThemeProvider>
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
