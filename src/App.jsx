// src/App.jsx
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

// Importações dos componentes
import Home from './pages/Home';
import About from './pages/About';
import Skills from './components/Skills';
import InterpersonalSkills from './components/InterpersonalSkills';
import Courses from './components/Courses';
import Projects from './pages/Projects';
import Contact from './pages/Contact';
import Header from './components/Header';
import Footer from './components/Footer';
import SocialIcons from './components/SocialIcons';
import ModeToggle from './components/ModeToggle';

// Importação dos estilos
import './styles/global.css';
import styles from './styles/main.module.css';

function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <Header />
      <main>
        <Home />
        <About />
        <Skills />
        <InterpersonalSkills />
        <Courses />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <SocialIcons />
      <ModeToggle toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />
    </motion.div>
  );
}

export default App;