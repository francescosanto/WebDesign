import React from 'react';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay, EffectFade } from 'swiper/modules';
import { ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

const Animations = () => {
  const [isPlaying, setIsPlaying] = React.useState(true);

  const animations = [
    {
      id: 1,
      title: 'Morphing Shapes',
      description: 'Trasformazioni geometriche fluide e interattive.',
      demo: (
        <div className="relative w-full h-64 overflow-hidden rounded-lg bg-gradient-to-br from-purple-400 to-pink-500">
          <motion.div
            animate={{
              borderRadius: ["20%", "50%", "20%"],
              rotate: [0, 180, 360],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-white bg-opacity-30"
          />
          <motion.div
            animate={{
              x: [0, 50, 0],
              y: [0, -30, 0],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute top-1/4 right-1/4 w-16 h-16 bg-white bg-opacity-40 rounded-full"
          />
          <div className="absolute bottom-4 left-4 text-white">
            <h4 className="text-xl font-bold">Morphing</h4>
            <p className="text-sm opacity-80">Forme dinamiche</p>
          </div>
        </div>
      ),
      features: ['Trasformazioni fluide', 'Interattività', 'Effetti 3D']
    },
    {
      id: 2,
      title: 'Particle Systems',
      description: 'Sistemi di particelle animate per effetti visivi avanzati.',
      demo: (
        <div className="relative w-full h-64 overflow-hidden rounded-lg bg-gradient-to-br from-gray-800 to-gray-900">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              animate={{
                x: [0, Math.random() * 300 - 150],
                y: [0, Math.random() * 300 - 150],
                opacity: [0, 1, 0],
                scale: [0, 1, 0],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
                ease: "easeInOut"
              }}
              className="absolute w-2 h-2 bg-primary-400 rounded-full"
              style={{
                left: `${20 + (i * 15) % 280}px`,
                top: `${20 + (i * 10) % 240}px`,
              }}
            />
          ))}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-white">
              <h4 className="text-xl font-bold mb-2">Particle System</h4>
            </div>
          </div>
        </div>
      ),
      features: ['Particelle dinamiche', 'Performance ottimizzata', 'Effetti personalizzabili']
    },
    {
      id: 3,
      title: 'Text Animations',
      description: 'Animazioni del testo per migliorare l\'engagement dell\'utente.',
      demo: (
        <div className="relative w-full h-64 overflow-hidden rounded-lg bg-gradient-to-br from-green-400 to-teal-500 flex items-center justify-center">
          <div className="text-center text-white">
            <motion.h4
              animate={{
                scale: [1, 1.1, 1],
                rotate: [0, 1, -1, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="text-3xl font-bold mb-4"
            >
              Testo Animato
            </motion.h4>
            <motion.p
              animate={{
                opacity: [0.5, 1, 0.5],
                y: [0, -10, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="text-lg opacity-90"
            >
              Caratteri in movimento
            </motion.p>
            <motion.div
              animate={{
                width: [0, 100, 0],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="h-1 bg-white mt-4 mx-auto"
            />
          </div>
        </div>
      ),
      features: ['Tipografia animata', 'Timing personalizzabile', 'Effetti di enfasi']
    }
  ];

  const toggleAutoplay = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <section id="animations" className="section-padding bg-gray-50 dark:bg-gray-800">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Le Mie Animazioni
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Esplora la mia creatività attraverso una collezione di animazioni 
            interattive e moderne, create con le tecnologie più avanzate.
          </p>
        </motion.div>

        {/* Animation Carousel */}
        <div className="flex justify-center">
          {/* Contenuto Centrale */}
          <div className="w-full max-w-4xl">
            {/* Controls */}
            <div className="flex justify-center items-center mb-8 space-x-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={toggleAutoplay}
                className="flex items-center space-x-2 px-4 py-2 bg-white dark:bg-gray-700 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-5 h-5 text-primary-600" />
                    <span className="text-gray-700 dark:text-gray-300">Pausa</span>
                  </>
                ) : (
                  <>
                    <Play className="w-5 h-5 text-primary-600" />
                    <span className="text-gray-700 dark:text-gray-300">Riproduci</span>
                  </>
                )}
              </motion.button>
            </div>

            {/* Swiper Carousel */}
            <Swiper
              modules={[Navigation, Autoplay, EffectFade]}
              spaceBetween={30}
              slidesPerView={1}
              navigation={{
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
              }}
                          autoplay={isPlaying ? {
              delay: 1500,
              disableOnInteraction: false,
            } : false}
              effect="fade"
              fadeEffect={{
                crossFade: true
              }}
              loop={true}
              className="w-full"
            >
              {animations.map((animation) => (
                <SwiperSlide key={animation.id}>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="text-center"
                  >
                    <div className="mb-8">
                      {animation.demo}
                    </div>
                    
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                      {animation.title}
                    </h3>
                    
                    <p className="text-lg text-gray-600 dark:text-gray-400 mb-6 max-w-2xl mx-auto">
                      {animation.description}
                    </p>
                    
                    <div className="flex flex-wrap justify-center gap-2">
                      {animation.features.map((feature, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 text-sm font-medium text-primary-600 bg-primary-100 dark:bg-primary-900 rounded-full"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-8 md:mt-12"
        >
          <div className="bg-white dark:bg-gray-700 rounded-xl md:rounded-2xl p-4 md:p-6 shadow-lg max-w-md md:max-w-lg mx-auto">
            <h3 className="text-lg md:text-xl font-bold text-gray-900 dark:text-white mb-2 md:mb-3">
              Vuoi Animazioni Personalizzate?
            </h3>
            <p className="text-sm md:text-base text-gray-600 dark:text-gray-300 mb-4 md:mb-5 max-w-xs md:max-w-md mx-auto">
              Posso creare animazioni su misura per il tuo progetto, 
              utilizzando le tecnologie più moderne e innovative.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary text-sm md:text-base px-4 py-2 md:px-6 md:py-3"
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Richiedi un Preventivo
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Animations;

