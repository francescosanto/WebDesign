import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Github, Play, Smartphone, Code, Laptop } from 'lucide-react';

const Portfolio = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const projects: Project[] = [
    {
      id: 1,
      title: 'Siti Web',
      description: 'Sito web per ristorante completamente responsive con integrazione API per prenotazioni Google Sheets e servizi Google Maps. Dimostra la mia capacità di creare siti web funzionali e integrati con servizi esterni.',
      image: '/Coding/Foto/project1.jpg',
      video: '/videos/Adagio Restaurant Mobile.mp4',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'Google Sheets API', 'Google Maps API', 'Responsive Design'],
      features: [
        'Design completamente responsive e mobile-first',
        'Integrazione API Google Sheets per gestione prenotazioni',
        'Integrazione Google Maps per localizzazione',
        'Interfaccia utente intuitiva e moderna',
        'Gestione dinamica dei contenuti tramite API'
      ],
      liveUrl: '#',
      githubUrl: '#',
      category: 'Siti Web Responsive',
      icon: Smartphone
    },
    {
      id: 2,
      title: 'Design professionale',
      description: 'Sito web professionale con HTML, CSS e JavaScript puro. Mostra le mie abilità nella creazione di caroselli avanzati, animazioni fluide e navigazione multilingua con transizioni professionali.',
      image: '/Coding/Foto/project2.jpg',
      video: '/videos/Santo Audio Engineer Presentazione.mp4',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'Caroselli', 'Animazioni CSS', 'Multilingua'],
      features: [
        'Caroselli interattivi e responsive',
        'Animazioni CSS fluide e professionali',
        'Sistema multilingua integrato',
        'Navigazione fluida tra le pagine',
        'Transizioni e micro-interazioni avanzate'
      ],
      liveUrl: '#',
      githubUrl: '#',
      category: 'Web Design Avanzato',
      icon: Code
    },
    {
      id: 3,
      title: 'Sessione di Coding',
      description: 'Video dimostrativo di una sessione di programmazione che mostra le mie abilità nella strutturazione di progetti, organizzazione del codice e metodologie di sviluppo professionali.',
      image: '/Coding/Foto/project3.jpg',
      video: '/videos/Coding.mp4',
      technologies: ['Struttura Progetti', 'Organizzazione Codice', 'Metodologie Dev', 'Best Practices'],
      features: [
        'Strutturazione logica dei progetti',
        'Organizzazione del codice sorgente',
        'Metodologie di sviluppo professionali',
        'Best practices di programmazione',
        'Workflow di sviluppo efficiente'
      ],
      liveUrl: '#',
      githubUrl: '#',
      category: 'Metodologie di Sviluppo',
      icon: Laptop
    }
  ];

  const openModal = (project: Project) => {
    setSelectedProject(project);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedProject(null);
    document.body.style.overflow = 'unset';
  };

  return (
    <section id="portfolio" className="section-padding">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Qualche esempio
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Una selezione dei miei progetti più recenti, che mostrano la varietà 
            delle mie competenze e la qualità del mio lavoro.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="card overflow-hidden cursor-pointer group"
              onClick={() => openModal(project)}
            >
              {/* Project Video Preview */}
              <div className="relative overflow-hidden">
                <video 
                  className="w-full h-48 object-contain bg-gray-100 dark:bg-gray-800"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                >
                  <source src={project.video} type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
                  <div className="bg-white dark:bg-gray-800 rounded-full p-3 opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <Play className="w-6 h-6 text-primary-600" />
                  </div>
                </div>
              </div>

              {/* Project Info */}
              <div className="p-6">
                <div className="mb-3">
                  <span className="inline-block px-3 py-1 text-sm font-medium text-primary-600 bg-primary-100 dark:bg-primary-900 rounded-full">
                    {project.category}
                  </span>
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-primary-600 transition-colors duration-300">
                  {project.title}
                </h3>
                
                <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-3">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 text-xs font-medium text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 rounded"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 3 && (
                    <span className="px-2 py-1 text-xs font-medium text-gray-500">
                      +{project.technologies.length - 3}
                    </span>
                  )}
                </div>

                <div className="text-primary-600 font-medium text-sm group-hover:text-primary-700 transition-colors duration-300">
                  Clicca per vedere i dettagli →
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-primary"
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Hai un Progetto in Mente?
          </motion.button>
        </motion.div>
      </div>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-75"
            onClick={closeModal}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="bg-white dark:bg-gray-800 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                  {selectedProject.title}
                </h3>
                <button
                  onClick={closeModal}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors duration-200"
                >
                  <X className="w-6 h-6 text-gray-500" />
                </button>
              </div>

              {/* Modal Content */}
              <div className="p-6">
                {/* Video Preview */}
                <div className="mb-6">
                  <video 
                    className="w-full h-64 rounded-lg object-contain bg-gray-100 dark:bg-gray-800"
                    controls
                    preload="metadata"
                  >
                    <source src={selectedProject.video} type="video/mp4" />
                    Il tuo browser non supporta la riproduzione video.
                  </video>
                </div>

                {/* Description */}
                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                    Descrizione
                  </h4>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    {selectedProject.description}
                  </p>
                </div>

                {/* Features */}
                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                    Caratteristiche Principali
                  </h4>
                  <ul className="space-y-2">
                    {selectedProject.features.map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <span className="w-2 h-2 bg-primary-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        <span className="text-gray-600 dark:text-gray-300">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technologies */}
                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                    Tecnologie Utilizzate
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 text-sm font-medium text-primary-600 bg-primary-100 dark:bg-primary-900 rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>


              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  video: string;
  technologies: string[];
  features: string[];
  liveUrl: string;
  githubUrl: string;
  category: string;
  icon: React.ElementType; // Added icon property
}

export default Portfolio;

