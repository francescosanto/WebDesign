import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Linkedin, 
  Github, 
  MessageCircle,
  CheckCircle,
  Send
} from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Rileva se l'utente è su mobile
  React.useEffect(() => {
    const checkMobile = () => {
      setIsMobile(/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent));
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleEmailClick = () => {
    // Verifica che i campi obbligatori siano compilati
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      alert('Per favore compila tutti i campi prima di inviare l\'email.');
      return;
    }

    // Crea il corpo dell'email con i dati inseriti dall'utente
    const emailBody = `Ciao Francesco,

Mi chiamo ${formData.name} e la mia email è ${formData.email}.

${formData.message}

Aspetto la tua risposta!

Cordiali saluti,
${formData.name}`;
    
    // Apre il servizio email predefinito dell'utente con i dati inseriti
    const mailtoLink = `mailto:fra.santo00@gmail.com?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(emailBody)}`;
    
    // Gestione specifica per mobile
    try {
      // Su mobile, window.open potrebbe non funzionare sempre
      // Proviamo prima con location.href
      if (isMobile) {
        // Su mobile, usa location.href per maggiore compatibilità
        window.location.href = mailtoLink;
      } else {
        // Su desktop, usa window.open
        window.open(mailtoLink);
      }
      
      // Mostra il messaggio di successo
      setIsSubmitted(true);
      // Nasconde il messaggio dopo 3 secondi
      setTimeout(() => {
        setIsSubmitted(false);
      }, 3000);
    } catch (error) {
      console.error('Errore nell\'apertura email:', error);
      // Fallback: copia i dati negli appunti e mostra istruzioni
      const fallbackText = `Nome: ${formData.name}\nEmail: ${formData.email}\nOggetto: ${formData.subject}\nMessaggio: ${formData.message}`;
      
      if (navigator.clipboard) {
        navigator.clipboard.writeText(fallbackText).then(() => {
          alert(`Dati copiati negli appunti! Apri manualmente la tua app email e incolla questo testo:\n\n${fallbackText}`);
        });
      } else {
        alert(`Apri manualmente la tua app email e scrivi:\n\n${fallbackText}`);
      }
    }
  };

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email',
      value: 'fra.santo00@gmail.com',
      link: 'mailto:fra.santo00@gmail.com',
      color: 'text-blue-500'
    },
    {
      icon: Phone,
      title: 'Telefono',
      value: '+39 3456152765',
      link: 'tel:+393456152765',
      color: 'text-green-500'
    },
    {
      icon: MapPin,
      title: 'Località',
      value: 'Seville, Spain (disponibile ovunque da remoto)',
      link: '#',
      color: 'text-purple-500'
    }
  ];

  const socialLinks = [
    {
      name: 'LinkedIn',
      icon: Linkedin,
      url: 'https://linkedin.com/in/francesco-santo',
      color: 'hover:text-blue-600',
      bgColor: 'hover:bg-blue-50 dark:hover:bg-blue-900/20'
    },
    {
      name: 'GitHub',
      icon: Github,
      url: 'https://github.com/francesco-santo',
      color: 'hover:text-gray-800 dark:hover:text-white',
      bgColor: 'hover:bg-gray-50 dark:hover:bg-gray-700'
    },
    {
      name: 'Fiverr',
      icon: MessageCircle,
      url: 'https://fiverr.com/francesco-santo',
      color: 'hover:text-green-600',
      bgColor: 'hover:bg-green-50 dark:hover:bg-green-900/20'
    }
  ];

  return (
    <section id="contact" className="section-padding bg-gray-50 dark:bg-gray-800">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Contattami
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Hai un progetto in mente? Vuoi discutere di una collaborazione? 
            Non esitare a contattarmi!
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-white dark:bg-gray-700 rounded-2xl p-8 shadow-lg"
          >
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6">
              Invia un Messaggio
            </h3>
            


            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  Email Aperta!
                </h4>
                <p className="text-gray-600 dark:text-gray-400">
                  Il tuo servizio email si è aperto con il messaggio compilato. 
                  Controlla e invia quando sei pronto!
                </p>
              </motion.div>
            ) : (
                            <form className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Nome Completo *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 sm:px-4 py-3 text-base sm:text-lg border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white transition-colors duration-200"
                      placeholder="Il tuo nome"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 sm:px-4 py-3 text-base sm:text-lg border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white transition-colors duration-200"
                      placeholder="tua@email.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Oggetto *
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 sm:px-4 py-3 text-base sm:text-lg border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white transition-colors duration-200"
                  >
                    <option value="">Seleziona un oggetto</option>
                    <option value="Richiesta Web Design">Web Design</option>
                    <option value="Richiesta Sviluppo Web">Sviluppo Web</option>
                    <option value="Richiesta Consulenza">Consulenza</option>
                    <option value="Richiesta Collaborazione">Collaborazione</option>
                    <option value="Altro">Altro</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-400 mb-2">
                    Messaggio *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={4}
                    className="w-full px-3 sm:px-4 py-3 text-base sm:text-lg border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white transition-colors duration-200 resize-none"
                    placeholder="Descrivi il tuo progetto, richiesta o collaborazione..."
                  />
                </div>

                <motion.button
                  type="button"
                  onClick={handleEmailClick}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center py-4 text-base sm:text-lg"
                >
                  <Mail className="w-5 h-5 mr-2 sm:mr-3" />
                  <span className="hidden sm:inline">Apri Email con Messaggio</span>
                  <span className="sm:hidden">Invia Email</span>
                </motion.button>
                

              </form>
            )}
          </motion.div>

          {/* Contact Info & Social */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6 lg:space-y-8 w-full"
          >
            {/* Contact Information */}
            <div className="bg-white dark:bg-gray-700 rounded-2xl p-6 sm:p-8 shadow-lg">
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-6">
                Informazioni di Contatto
              </h3>
              
              <div className="space-y-4 sm:space-y-6">
                {contactInfo.map((info, index) => (
                  <motion.a
                    key={info.title}
                    href={info.link}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.02 }}
                    className="flex items-center space-x-4 p-4 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors duration-200"
                  >
                    <div className={`p-3 rounded-lg bg-gray-100 dark:bg-gray-600 ${info.color}`}>
                      <info.icon className="w-6 h-6" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h4 className="font-semibold text-gray-900 dark:text-white">
                        {info.title}
                      </h4>
                      <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base">
                        {info.value}
                      </p>
                    </div>
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

