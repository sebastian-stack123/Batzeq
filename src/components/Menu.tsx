import { MAIN_DISHES, STARTERS, PIZZAS_PASTAS, DESSERTS, MENU_LINK } from "../data";
import { MenuCategory } from "./MenuCategory";
import { motion } from "motion/react";
import { Button } from "./Button";

export function Menu() {
  return (
    <section id="menu" className="py-24 bg-[#FAFAFA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-bold tracking-[0.2em] text-wine-red uppercase mb-3"
          >
            Nuestra Carta
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-5xl font-serif font-bold text-soft-black"
          >
            Platos Destacados
          </motion.h3>
        </div>

        <div className="max-w-5xl mx-auto">
          <MenuCategory title="Entradas y Especialidades" items={STARTERS} />
          <MenuCategory title="Platillos Principales" items={MAIN_DISHES} />
          <MenuCategory title="Pizzas y Pastas Artesanales" items={PIZZAS_PASTAS} />
          <MenuCategory title="Postres" items={DESSERTS} />
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex justify-center mt-16"
          >
            <Button href={MENU_LINK} isExternal size="lg">
              Ver Menú Completo
            </Button>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
