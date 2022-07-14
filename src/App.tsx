import React from 'react';
import './App.css';
import { Hero, Navbar } from './components';
import { Experience } from './components/Experience';
import { Portfolio } from './components/Portfolio';
import Services from './components/Services';
import { Testimonials } from './components/Testimonials';
import { Works } from './components/Works';

function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <Services />
      <Experience />
      <Works />
      <Portfolio />
      <Testimonials />
    </div>
  );
}

export default App;
