import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Projects from '../components/Projects';
import Skills from '../components/Skills';
import Packages from '../components/Packages'; // <--- 1. IMPORTAR
import Contact from '../components/Contact';

const Home = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <Projects />
      <Skills />
      <Packages /> {/* <--- 2. AGREGAR AQUÍ */}
      <Contact />
    </>
  );
};

export default Home;