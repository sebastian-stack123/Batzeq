import { motion } from "motion/react";
import { Button } from "./Button";
import { MENU_LINK, WA_LINK } from "../data";

export function CTA() {
  return (
    <section className="py-24 bg-wine-red text-center relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-white blur-3xl"></div>
        <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-white blur-3xl"></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 relative z-10">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-serif font-bold text-white mb-6 leading-tight"
        >
          Descubre una experiencia gastronómica diferente
        </motion.h2>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-lg md:text-xl text-warm-yellow/90 mb-10 font-light"
        >
          Reserva tu mesa o realiza tu pedido por WhatsApp.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button 
            href={WA_LINK} 
            isExternal 
            size="lg" 
            className="w-full sm:w-auto bg-warm-yellow text-wine-red hover:bg-[#d6a233] focus:ring-white"
          >
            Ordenar Ahora
          </Button>
          <Button 
            href={MENU_LINK} 
            isExternal 
            size="lg" 
            variant="outline" 
            className="w-full sm:w-auto border-white text-white hover:bg-white hover:text-wine-red focus:ring-white"
          >
            Ver Menú Completo
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
