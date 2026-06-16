import { motion } from "motion/react";
import { type MenuItem } from "../data";

interface MenuCategoryProps {
  title: string;
  items: MenuItem[];
}

export function MenuCategory({ title, items }: MenuCategoryProps) {
  return (
    <div className="mb-16">
      <h3 className="text-3xl font-serif font-bold text-wine-red border-b border-gray-200 pb-4 mb-8">
        {title}
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
        {items.map((item, index) => (
          <motion.div 
            key={item.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="flex flex-col sm:flex-row gap-6 group cursor-pointer"
          >
            <div className="flex-shrink-0 w-full sm:w-32 h-48 sm:h-32 rounded-lg overflow-hidden relative">
              <img 
                src={item.image} 
                alt={item.name} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500"></div>
            </div>
            
            <div className="flex flex-col flex-grow">
              <div className="flex justify-between items-baseline mb-2 border-b border-dashed border-gray-300 pb-1">
                <h4 className="text-xl font-medium font-serif text-soft-black group-hover:text-wine-red transition-colors duration-300">
                  {item.name}
                </h4>
                <span className="text-lg font-semibold text-dark-orange ml-4 whitespace-nowrap">
                  {item.price}
                </span>
              </div>
              {item.description && (
                <p className="text-sm text-gray-500 leading-relaxed">
                  {item.description}
                </p>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
