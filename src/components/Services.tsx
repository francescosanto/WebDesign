import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Globe, 
  Smartphone, 
  Palette, 
  Code, 
  Zap, 
  Database,
  Search,
  Shield,
  TrendingUp,
  Users,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

const Services = () => {
  const [expandedService, setExpandedService] = useState<number | null>(null);
  const [expandedBenefits, setExpandedBenefits] = useState(false);
  const [expandedProcess, setExpandedProcess] = useState(false);

  const toggleService = (serviceId: number) => {
    setExpandedService(expandedService === serviceId ? null : serviceId);
  };

  const toggleBenefits = () => {
    setExpandedBenefits(!expandedBenefits);
  };

  const toggleProcess = () => {
    setExpandedProcess(!expandedProcess);
  };

  const services = [
    {
      id: 1,
      icon: Globe,
      title: 'Web Design',
      description: 'Creo design moderni e accattivanti che catturano l\'attenzione e migliorano l\'esperienza utente.',
      features: [
        'Design responsive e mobile-first',
        'Interfacce intuitive e user-friendly',
        'Branding e identità visiva',
        'Prototipi interattivi',
        'Design system e componenti riutilizzabili'
      ],
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      id: 2,
      icon: Smartphone,
      title: 'Landing Pages',
      description: 'Landing page ottimizzate per la conversione con design accattivanti e call-to-action efficaci.',
      features: [
        'Copywriting persuasivo',
        'A/B testing e ottimizzazione',
        'Integrazione analytics',
        'Form di contatto ottimizzati',
        'Performance e velocità di caricamento'
      ],
      color: 'from-purple-500 to-pink-500',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      id: 3,
      icon: Code,
      title: 'Siti Responsive',
      description: 'Siti web completamente responsive che si adattano perfettamente a tutti i dispositivi.',
      features: [
        'Design mobile-first',
        'Performance ottimizzate',
        'SEO on-page',
        'Accessibilità web',
        'Manutenzione e aggiornamenti'
      ],
      color: 'from-green-500 to-emerald-500',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      id: 4,
      icon: Database,
      title: 'API Integration',
      description: 'Integrazione di API esterne e sviluppo di API personalizzate per la tua applicazione.',
      features: [
        'REST API e GraphQL',
        'Autenticazione e sicurezza',
        'Documentazione API',
        'Testing e debugging',
        'Monitoraggio e logging'
      ],
      color: 'from-orange-500 to-red-500',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    },
    {
      id: 5,
      icon: Zap,
      title: 'AI-Powered Development',
      description: 'Sviluppo di soluzioni intelligenti che utilizzano l\'intelligenza artificiale e il machine learning.',
      features: [
        'Chatbot e assistenti virtuali',
        'Analisi predittiva dei dati',
        'Automazione dei processi',
        'Riconoscimento immagini e testo',
        'Personalizzazione dinamica'
      ],
      color: 'from-yellow-500 to-amber-500',
      bgColor: 'bg-yellow-50 dark:bg-yellow-900/20'
    },
    {
      id: 6,
      icon: TrendingUp,
      title: 'Performance & SEO',
      description: 'Ottimizzazione delle performance e miglioramento del posizionamento sui motori di ricerca.',
      features: [
        'Ottimizzazione Core Web Vitals',
        'SEO tecnico e on-page',
        'Analisi delle performance',
        'Compressione e caching',
        'Monitoraggio continuo'
      ],
      color: 'from-indigo-500 to-purple-500',
      bgColor: 'bg-indigo-50 dark:bg-indigo-900/20'
    }
  ];

  const benefits = [
    {
      icon: Search,
      title: 'Analisi Approfondita',
      description: 'Studio dettagliato dei requisiti e degli obiettivi del progetto.'
    },
    {
      icon: Users,
      title: 'Collaborazione Attiva',
      description: 'Lavoro a stretto contatto con te durante tutto il processo di sviluppo.'
    },
    {
      icon: Shield,
      title: 'Qualità Garantita',
      description: 'Codice pulito, testato e documentato per risultati eccellenti.'
    }
  ];

  return (
    <section id="services" className="section-padding">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            I Miei Servizi
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Offro una gamma completa di servizi per trasformare le tue idee 
            in soluzioni digitali innovative e funzionali.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-20">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="card overflow-hidden group cursor-pointer"
              onClick={() => toggleService(service.id)}
            >
              {/* Service Header - Always Visible */}
              <div className={`p-4 ${service.bgColor} transition-all duration-300`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`inline-flex p-2 rounded-lg bg-gradient-to-r ${service.color} text-white`}>
                      <service.icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                      {service.title}
                    </h3>
                  </div>
                  <motion.div
                    animate={{ rotate: expandedService === service.id ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="text-gray-600 dark:text-gray-400"
                  >
                    {expandedService === service.id ? (
                      <ChevronUp className="w-5 h-5" />
                    ) : (
                      <ChevronDown className="w-5 h-5" />
                    )}
                  </motion.div>
                </div>
                
                {/* Short Description - Always Visible */}
                <p className="text-sm text-gray-600 dark:text-gray-300 mt-3 line-clamp-2">
                  {service.description}
                </p>
              </div>

              {/* Expandable Content */}
              <AnimatePresence>
                {expandedService === service.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <div className="p-4 border-t border-gray-200 dark:border-gray-600">
                      <h4 className="font-semibold text-gray-900 dark:text-white mb-3 text-sm">
                        Cosa Include:
                      </h4>
                      <ul className="space-y-2 mb-4">
                        {service.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-start">
                            <span className="w-2 h-2 bg-primary-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                            <span className="text-sm text-gray-600 dark:text-gray-300">
                              {feature}
                            </span>
                          </li>
                        ))}
                      </ul>
                      
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full btn-primary text-sm py-2"
                        onClick={(e) => {
                          e.stopPropagation();
                          document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                        }}
                      >
                        Richiedi Preventivo
                      </motion.button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Benefits Section - Expandable */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center mb-6">
            <h3 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">
              Perché Scegliere i Miei Servizi?
            </h3>
            <button
              onClick={toggleBenefits}
              className="ml-2 md:ml-3 p-1.5 md:p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors duration-200 md:hidden"
            >
              {expandedBenefits ? (
                <ChevronUp className="w-4 h-4 md:w-5 md:h-5 text-gray-600 dark:text-gray-400" />
              ) : (
                <ChevronDown className="w-4 h-4 md:w-5 md:h-5 text-gray-600 dark:text-gray-400" />
              )}
            </button>
          </div>
          
          <AnimatePresence>
            {expandedBenefits && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                className="overflow-hidden"
              >
                <div className="grid md:grid-cols-3 gap-4 md:gap-6">
                  {benefits.map((benefit, index) => (
                    <motion.div
                      key={benefit.title}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="text-center"
                    >
                      <div className="inline-flex p-2 md:p-3 rounded-full bg-primary-100 dark:bg-primary-900 text-primary-600 mb-2 md:mb-3">
                        <benefit.icon className="w-5 h-5 md:w-6 md:h-6" />
                      </div>
                      <h4 className="text-base md:text-lg font-semibold text-gray-900 dark:text-white mb-1 md:mb-2">
                        {benefit.title}
                      </h4>
                      <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400">
                        {benefit.description}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Benefits Preview - Always visible on mobile when collapsed */}
          {!expandedBenefits && (
            <div className="md:hidden">
              <div className="grid grid-cols-3 gap-2 md:gap-4">
                {benefits.map((benefit, index) => (
                  <div key={benefit.title} className="text-center">
                    <div className="inline-flex p-1.5 md:p-2 rounded-full bg-primary-100 dark:bg-primary-900 text-primary-600 mb-1.5 md:mb-2">
                      <benefit.icon className="w-4 h-4 md:w-5 md:h-5" />
                    </div>
                    <h4 className="text-xs md:text-sm font-semibold text-gray-900 dark:text-white mb-1">
                      {benefit.title}
                    </h4>
                  </div>
                ))}
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-500 mt-2 md:mt-3">
                Tocca per vedere i dettagli
              </p>
            </div>
          )}

          {/* Benefits always visible on desktop */}
          <div className="hidden md:grid md:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="inline-flex p-3 rounded-full bg-primary-100 dark:bg-primary-900 text-primary-600 mb-3">
                  <benefit.icon className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {benefit.title}
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Process Section - Expandable */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-white dark:bg-gray-700 rounded-xl md:rounded-2xl p-4 md:p-8 shadow-lg"
        >
          <div className="flex items-center justify-center mb-6 md:mb-8">
            <h3 className="text-xl md:text-3xl font-bold text-gray-900 dark:text-white text-center">
              Il Mio Processo di Lavoro
            </h3>
            <button
              onClick={toggleProcess}
              className="ml-2 md:ml-3 p-1.5 md:p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors duration-200 md:hidden"
            >
              {expandedProcess ? (
                <ChevronUp className="w-4 h-4 md:w-5 md:h-5 text-gray-600 dark:text-gray-400" />
              ) : (
                <ChevronDown className="w-4 h-4 md:w-5 md:h-5 text-gray-600 dark:text-gray-400" />
              )}
            </button>
          </div>
          
          <AnimatePresence>
            {expandedProcess && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                className="overflow-hidden"
              >
                <div className="grid md:grid-cols-4 gap-4 md:gap-6">
                  {[
                    { step: '01', title: 'Consulenza', desc: 'Analisi dei requisiti e pianificazione' },
                    { step: '02', title: 'Design', desc: 'Creazione di mockup e prototipi' },
                    { step: '03', title: 'Sviluppo', desc: 'Codifica e implementazione' },
                    { step: '04', title: 'Testing', desc: 'Test e ottimizzazione finale' }
                  ].map((phase, index) => (
                    <motion.div
                      key={phase.step}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="text-center"
                    >
                      <div className="w-12 h-12 md:w-16 md:h-16 bg-primary-600 text-white rounded-full flex items-center justify-center text-sm md:text-xl font-bold mx-auto mb-3 md:mb-4">
                        {phase.step}
                      </div>
                      <h4 className="text-sm md:text-lg font-semibold text-gray-900 dark:text-white mb-1 md:mb-2">
                        {phase.title}
                      </h4>
                      <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400">
                        {phase.desc}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Process Preview - Always visible on mobile when collapsed */}
          {!expandedProcess && (
            <div className="md:hidden">
              <div className="grid grid-cols-4 gap-2 md:gap-4">
                {[
                  { step: '01', title: 'Consulenza' },
                  { step: '02', title: 'Design' },
                  { step: '03', title: 'Sviluppo' },
                  { step: '04', title: 'Testing' }
                ].map((phase, index) => (
                  <div key={phase.step} className="text-center">
                    <div className="w-8 h-8 md:w-12 md:h-12 bg-primary-600 text-white rounded-full flex items-center justify-center text-xs md:text-sm font-bold mx-auto mb-1.5 md:mb-2">
                      {phase.step}
                    </div>
                    <h4 className="text-xs font-semibold text-gray-900 dark:text-white">
                      {phase.title}
                    </h4>
                  </div>
                ))}
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-500 mt-3 md:mt-4 text-center">
                Tocca per vedere i dettagli del processo
              </p>
            </div>
          )}

          {/* Process always visible on desktop */}
          <div className="hidden md:grid md:grid-cols-4 gap-6">
            {[
              { step: '01', title: 'Consulenza', desc: 'Analisi dei requisiti e pianificazione' },
              { step: '02', title: 'Design', desc: 'Creazione di mockup e prototipi' },
              { step: '03', title: 'Sviluppo', desc: 'Codifica e implementazione' },
              { step: '04', title: 'Testing', desc: 'Test e ottimizzazione finale' }
            ].map((phase, index) => (
              <motion.div
                key={phase.step}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  {phase.step}
                </div>
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {phase.title}
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {phase.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-primary-600 to-blue-600 rounded-2xl p-8 text-white">
            <h3 className="text-3xl font-bold mb-4">
              Pronto a Iniziare il Tuo Progetto?
            </h3>
            <p className="text-xl opacity-90 mb-6 max-w-2xl mx-auto">
              Contattami per discutere delle tue esigenze e ricevere un preventivo personalizzato.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-primary-600 hover:bg-gray-100 font-medium py-3 px-8 rounded-lg transition-all duration-300"
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Iniziamo Subito
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;

