import { motion } from "motion/react";
import { MENU_LINK, WA_LINK } from "../data";
import { Button } from "./Button";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: "Inicio", href: "#" },
    { name: "Nosotros", href: "#nosotros" },
    { name: "Menú", href: "#menu" },
    { name: "Experiencia", href: "#experiencia" },
  ];

  return (
    <nav className="fixed w-full z-50 bg-cream-white/90 backdrop-blur-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0">
            <a href="#" className="font-serif text-3xl font-bold tracking-wider text-wine-red">
              BATZEQ
            </a>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            {links.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-soft-black hover:text-dark-orange transition-colors duration-200 text-sm tracking-wide uppercase font-medium"
              >
                {link.name}
              </a>
            ))}
            <Button href={MENU_LINK} isExternal size="sm" variant="outline">
              Menú Completo
            </Button>
            <Button href={WA_LINK} isExternal size="sm">
              Pedir Ahora
            </Button>
          </div>

          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="text-soft-black hover:text-wine-red focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-cream-white border-b border-gray-200"
        >
          <div className="px-4 pt-2 pb-6 space-y-2">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="block px-3 py-2 text-base font-medium text-soft-black hover:text-wine-red"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <div className="pt-4 flex flex-col space-y-3 px-3">
              <Button href={MENU_LINK} isExternal variant="outline" className="w-full">
                Menú Completo
              </Button>
              <Button href={WA_LINK} isExternal className="w-full">
                Pedir Ahora
              </Button>
            </div>
          </div>
        </motion.div>
      )}
    </nav>
  );
}
