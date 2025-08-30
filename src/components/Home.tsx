import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Code, Palette, Zap } from 'lucide-react';

const Home = () => {
  const scrollToNext = () => {
    const element = document.querySelector('#about');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-blue-900"></div>
        
        {/* Floating Elements */}
        <motion.div
          animate={{
            y: [0, -20, 0],
            rotate: [0, 5, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-20 left-10 w-20 h-20 bg-primary-200 dark:bg-primary-800 rounded-full opacity-20"
        />
        
        <motion.div
          animate={{
            y: [0, 20, 0],
            rotate: [0, -5, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-40 right-20 w-16 h-16 bg-blue-200 dark:bg-blue-800 rounded-full opacity-20"
        />
        
        <motion.div
          animate={{
            y: [0, -15, 0],
            x: [0, 10, 0],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute bottom-40 left-1/4 w-12 h-12 bg-purple-200 dark:bg-purple-800 rounded-full opacity-20"
        />
      </div>

      <div className="container-custom text-center relative z-10 flex flex-col justify-center min-h-screen">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 dark:text-white mb-6">
            Ciao, sono{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-blue-600">
              Francesco
            </span>
          </h1>
          
          <h2 className="text-2xl md:text-3xl text-gray-700 dark:text-gray-300 mb-8 font-medium">
            Web Designer & Developer
          </h2>
          
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Creo esperienze digitali straordinarie combinando design creativo, 
            sviluppo tecnico avanzato e intelligenza artificiale per trasformare 
            le tue idee in realtà.
          </p>
        </motion.div>

        {/* Skills Icons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex justify-center items-center space-x-8 mt-8"
        >
          <motion.div
            whileHover={{ scale: 1.1, y: -5 }}
            className="flex flex-col items-center space-y-2"
          >
            <div className="p-4 bg-white dark:bg-gray-800 rounded-full shadow-lg">
              <Code className="w-8 h-8 text-primary-600" />
            </div>
            <span className="text-sm text-gray-600 dark:text-gray-400">Sviluppo</span>
          </motion.div>
          
          <motion.div
            whileHover={{ scale: 1.1, y: -5 }}
            className="flex flex-col items-center space-y-2"
          >
            <div className="p-4 bg-white dark:bg-gray-800 rounded-full shadow-lg">
              <Palette className="w-8 h-8 text-primary-600" />
            </div>
            <span className="text-sm text-gray-600 dark:text-gray-400">Design</span>
          </motion.div>
          
          <motion.div
            whileHover={{ scale: 1.1, y: -5 }}
            className="flex flex-col items-center space-y-2"
          >
            <div className="p-4 bg-white dark:bg-gray-800 rounded-full shadow-lg">
              <Zap className="w-8 h-8 text-primary-600" />
            </div>
            <span className="text-sm text-gray-600 dark:text-gray-400">AI</span>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.button
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            onClick={scrollToNext}
            className="text-gray-400 hover:text-primary-600 transition-colors duration-300"
          >
            <ChevronDown className="w-8 h-8" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Home;

