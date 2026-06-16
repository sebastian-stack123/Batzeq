import { motion } from "motion/react";
import { MapPin } from "lucide-react";

export function Location() {
  return (
    <section className="py-24 bg-cream-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-bold tracking-[0.2em] text-wine-red uppercase mb-3"
          >
            Encuéntranos
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-5xl font-serif font-bold text-soft-black"
          >
            Nuestra Ubicación
          </motion.h3>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="col-span-1 bg-white p-8 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center justify-center text-center"
          >
            <div className="w-16 h-16 bg-orange-50 rounded-full flex items-center justify-center mb-6">
              <MapPin className="w-8 h-8 text-dark-orange" />
            </div>
            <h4 className="text-xl font-serif font-bold text-soft-black mb-4">Dirección</h4>
            <p className="text-gray-600 leading-relaxed font-light mb-8 max-w-[250px]">
              Alexander Von Humboldt<br />
              y Ernesto Noboa Caamaño N29-37<br />
              170408, Quito, Ecuador
            </p>
            
            <div className="w-full h-px bg-gray-100 mb-8"></div>
            
            <h4 className="text-lg font-serif font-bold text-soft-black mb-4">Horarios</h4>
            <p className="text-gray-600 leading-relaxed font-light">
              <span className="font-medium text-soft-black">Lunes a Sábado</span><br />
              9:00 AM - 9:00 PM<br /><br />
              <span className="font-medium text-soft-black">Domingo</span><br />
              9:00 AM - 4:00 PM
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="col-span-1 lg:col-span-2 rounded-xl overflow-hidden min-h-[400px] shadow-sm border border-gray-100 relative"
          >
            <iframe 
              src="https://maps.google.com/maps?q=Alexander+Von+Humboldt+y+Ernesto+Noboa+Caama%C3%B1o+N29-37,+170408+Quito&t=&z=16&ie=UTF8&iwloc=&output=embed" 
              width="100%" 
              height="100%" 
              style={{ border: 0, minHeight: '400px', display: 'block' }} 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación de BATZEQ Restaurant"
              className="absolute inset-0"
            ></iframe>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
