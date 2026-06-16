import { motion } from "motion/react";
import { Leaf, ChefHat, Heart, Sun } from "lucide-react";

export function About() {
  const features = [
    {
      icon: <Leaf className="w-8 h-8 text-dark-orange" />,
      title: "Ingredientes seleccionados"
    },
    {
      icon: <ChefHat className="w-8 h-8 text-dark-orange" />,
      title: "Cocina artesanal"
    },
    {
      icon: <Heart className="w-8 h-8 text-dark-orange" />,
      title: "Ambiente acogedor"
    },
    {
      icon: <Sun className="w-8 h-8 text-dark-orange" />,
      title: "Terraza al aire libre"
    }
  ];

  return (
    <section id="nosotros" className="py-24 bg-cream-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-sm font-bold tracking-[0.2em] text-wine-red uppercase mb-3">Sobre BATZEQ</h2>
              <h3 className="text-4xl md:text-5xl font-serif font-bold text-soft-black leading-tight">
                Tradición y sabor en cada plato
              </h3>
            </div>
            
            <p className="text-lg text-gray-600 leading-relaxed font-light">
              En <span className="font-semibold text-wine-red">BATZEQ</span> combinamos tradición, ingredientes orgánicos y preparación artesanal para ofrecer una experiencia auténtica inspirada en las cocinas de Israel, Italia y el Medio Oriente. Cada plato es preparado cuidadosamente para resaltar sabores frescos y memorables.
            </p>

            <div className="grid grid-cols-2 gap-8 pt-8">
              {features.map((feature, index) => (
                <div key={index} className="flex flex-col space-y-3">
                  <div className="bg-orange-50 w-16 h-16 rounded-full flex items-center justify-center">
                    {feature.icon}
                  </div>
                  <span className="font-medium text-soft-black">{feature.title}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-t-full overflow-hidden shadow-2xl relative">
              <img 
                src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="Chef preparing mediterranean food" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 border-4 border-white border-opacity-20 rounded-t-full scale-[0.95]"></div>
            </div>
            <div className="absolute -bottom-8 -left-8 bg-wine-red text-white p-6 md:p-8 shadow-xl max-w-[200px] md:max-w-[240px]">
              <p className="font-serif text-2xl font-bold mb-2">100%</p>
              <p className="text-sm text-gray-200">Artesanal y preparado con pasión</p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
