import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Navbar from './components/Navbar.tsx';
import Home from './components/Home.tsx';
import About from './components/About.tsx';
import Portfolio from './components/Portfolio.tsx';
import Animations from './components/Animations.tsx';
import Services from './components/Services.tsx';
import Contact from './components/Contact.tsx';
import ThemeToggle from './components/ThemeToggle.tsx';

function App() {
  const [isDark, setIsDark] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Controlla se l'utente ha una preferenza per il tema scuro
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    }
    
    // Simula un breve caricamento
    setTimeout(() => setIsLoading(false), 1000);
  }, []);

  const toggleTheme = () => {
    setIsDark(!isDark);
    if (isDark) {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    } else {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white dark:bg-gray-900 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <div className="w-16 h-16 border-4 border-primary-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Caricamento...
          </h2>
        </motion.div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300 ${isDark ? 'dark' : ''}`}>
      <ThemeToggle isDark={isDark} toggleTheme={toggleTheme} />
      <Navbar />
      
      <main>
        <Home />
        <About />
        <Portfolio />
        <Animations />
        <Services />
        <Contact />
      </main>
      
      <footer className="bg-gray-100 dark:bg-gray-800 py-8 text-center text-gray-600 dark:text-gray-400">
        <div className="container-custom">
          <p>&copy; 2025 Francesco Santo. Tutti i diritti riservati.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;

