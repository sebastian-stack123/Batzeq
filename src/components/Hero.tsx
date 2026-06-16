import { motion } from "motion/react";
import { Button } from "./Button";
import { MENU_LINK, WA_LINK } from "../data";

export function Hero() {
  return (
    <div className="relative min-h-[90vh] flex items-center justify-center bg-[#1A1A1A]">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1541518763669-27fef04b14ea?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
          alt="Cocina artesanal mediterránea y medio oriente" 
          className="w-full h-full object-cover opacity-60"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto mt-20">
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="block text-warm-yellow font-medium uppercase tracking-[0.2em] mb-4 text-sm md:text-base"
        >
          Cocina Artesanal
        </motion.span>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white mb-6 leading-tight"
        >
          Sabores auténticos del Medio Oriente y Mediterráneo
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-lg md:text-xl text-gray-200 mb-10 max-w-3xl mx-auto font-light"
        >
          Ingredientes seleccionados, recetas artesanales y una experiencia gastronómica única en Quito.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button href={MENU_LINK} isExternal size="lg" className="w-full sm:w-auto">
            Ver Menú
          </Button>
          <Button href={WA_LINK} isExternal size="lg" variant="secondary" className="w-full sm:w-auto">
            Pedir por WhatsApp
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
