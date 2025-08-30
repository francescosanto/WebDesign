import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Code, 
  Palette, 
  Brain, 
  Globe, 
  Smartphone, 
  Zap,
  FileCode,
  FileText,
  Terminal,
  Database,
  GitBranch,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

const About = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  
  const skills = [
    { name: 'HTML5', icon: FileCode, color: 'text-orange-500' },
    { name: 'CSS3', icon: FileText, color: 'text-blue-500' },
    { name: 'JavaScript', icon: Terminal, color: 'text-yellow-500' },
    { name: 'Python', icon: Code, color: 'text-green-500' },
    { name: 'Database', icon: Database, color: 'text-purple-500' },
    { name: 'Git', icon: GitBranch, color: 'text-red-500' },
  ];

  const experiences = [
    {
      icon: Brain,
      title: 'Laurea in Fisica',
      description: 'Formazione scientifica solida con focus su analisi dati e modellizzazione matematica.',
      color: 'text-blue-500'
    },
    {
      icon: Code,
      title: 'Programmatore',
      description: 'Sviluppo software con linguaggi moderni e best practices di programmazione.',
      color: 'text-green-500'
    },
    {
      icon: Palette,
      title: 'Web Designer',
      description: 'Creazione di interfacce user-friendly e design responsive per il web.',
      color: 'text-purple-500'
    },
    {
      icon: Zap,
      title: 'AI & Machine Learning',
      description: 'Esperienza nell\'integrazione di soluzioni AI per automazione e ottimizzazione.',
      color: 'text-yellow-500'
    }
  ];

  return (
    <section id="about" className="section-padding bg-gray-50 dark:bg-gray-800">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Chi Sono
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Un professionista creativo che combina formazione scientifica, 
            competenze tecniche e passione per l'innovazione digitale.
          </p>
        </motion.div>

        {/* Contenuto espandibile - visibile solo su desktop o quando espanso su mobile */}
        <div className={`${isExpanded ? 'block' : 'hidden md:block'}`}>
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            {/* About Text */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                La Mia Storia
              </h3>
              <div className="space-y-4 text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                <p>
                  Sono Francesco Santo, un laureato in Fisica con una passione per la tecnologia 
                  e l'innovazione. La mia formazione scientifica mi ha insegnato a pensare in modo 
                  analitico e a risolvere problemi complessi.
                </p>
                <p>
                  Nel corso degli anni, ho sviluppato competenze in programmazione, web design 
                  e intelligenza artificiale, creando soluzioni digitali che combinano 
                  funzionalità, estetica e usabilità.
                </p>
                <p>
                  Credo che la tecnologia debba essere accessibile a tutti e mi dedico a creare 
                  esperienze digitali che non solo funzionino perfettamente, ma che siano anche 
                  piacevoli da utilizzare.
                </p>
              </div>
            </motion.div>

            {/* Experience Cards */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              {experiences.map((exp, index) => (
                <motion.div
                  key={exp.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start space-x-3 p-3 md:p-4 bg-white dark:bg-gray-700 rounded-lg shadow-md hover:shadow-lg transition-all duration-300"
                >
                  <div className={`p-2 rounded-md bg-gray-100 dark:bg-gray-600 ${exp.color}`}>
                    <exp.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                      {exp.title}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      {exp.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Skills Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-12">
              Le Mie Competenze
            </h3>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
              {skills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, y: 20, rotate: -5, scale: 0.8 }}
                  whileInView={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
                  transition={{ 
                    duration: 0.6, 
                    delay: index * 0.1,
                    type: "spring",
                    stiffness: 100
                  }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.1, y: -8, rotate: 2 }}
                  className="flex flex-col items-center space-y-3 p-6 bg-white dark:bg-gray-700 rounded-xl shadow-lg hover:shadow-xl transition-all duration-150 cursor-pointer"
                >
                  <motion.div 
                    className={`p-4 rounded-full bg-gray-100 dark:bg-gray-600 ${skill.color}`}
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <skill.icon className="w-8 h-8" />
                  </motion.div>
                  <span className="font-medium text-gray-900 dark:text-white">
                    {skill.name}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Additional Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mt-16 text-center"
          >
            <div className="bg-white dark:bg-gray-700 rounded-2xl p-8 shadow-lg">
              <h4 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Perché Scegliere Me?
              </h4>
              <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                Combino creatività artistica con precisione scientifica, creando soluzioni 
                digitali che non solo soddisfano i requisiti tecnici, ma superano le aspettative 
                degli utenti. Ogni progetto è un'opportunità per innovare e migliorare.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Pulsante espandi/comprimi - visibile solo su mobile */}
        <div className="md:hidden text-center mt-8">
          <motion.button
            onClick={() => setIsExpanded(!isExpanded)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center space-x-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <span>{isExpanded ? 'Mostra meno' : 'Leggi di più'}</span>
            <motion.div
              animate={{ rotate: isExpanded ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
            </motion.div>
          </motion.button>
        </div>
      </div>
    </section>
  );
};

export default About;

