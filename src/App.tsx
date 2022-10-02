import React, { lazy, useEffect, Suspense } from 'react';
import { Routes, Route } from "react-router-dom";
import initializeFirebase from 'helpers/initializeFirebase';
import { useEagerConnect } from 'hooks/useEagerConnect';
import { Loader } from 'components';

import 'tippy.js/dist/tippy.css'

const Home = lazy(() => import('./views/Home'))
const Services = lazy(() => import('./views/Services'))
const Projects = lazy(() => import('./views/Projects'))
const About = lazy(() => import('./views/About'))
const Contact = lazy(() => import('./views/Contact'))
const Deploy = lazy(() => import('./views/DeployERC20'))
const ContractPanel = lazy(() => import('./views/ContractPanel'))

const App = () => {
  useEagerConnect()

  useEffect(() => {
    initializeFirebase()
  }, [])

  return (
    <Suspense fallback={<Loader />}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/deploy" element={<Deploy />} />
        <Route path="/contracts/:contractAddress" element={<ContractPanel />} />
      </Routes>
    </Suspense>
  );
}

export default App;
