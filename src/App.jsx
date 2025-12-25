import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
// import { HelmetProvider } from 'react-helmet-async'; <--- BORRA ESTO

import Home from './pages/Home';
import AllProjects from './pages/AllProjects';
import AllSkills from './pages/AllSkills';
import Footer from './components/Footer';

const App = () => {
  return (
    // <HelmetProvider> <--- BORRA ESTO
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/proyectos" element={<AllProjects />} />
          <Route path="/habilidades" element={<AllSkills />} />
        </Routes>
        <Footer /> 
      </BrowserRouter>
    // </HelmetProvider> <--- BORRA ESTO
  );
};

export default App;