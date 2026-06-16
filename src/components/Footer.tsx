import { Instagram, MapPin, Clock, Phone, Facebook } from "lucide-react";
import { WA_LINK } from "../data";

export function Footer() {
  return (
    <footer className="bg-soft-black text-gray-300 py-16 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          <div className="space-y-6">
            <h2 className="font-serif text-3xl font-bold tracking-wider text-white">BATZEQ</h2>
            <p className="text-gray-400 font-light max-w-sm">
              Cocina Artesanal de Medio Oriente y Mediterránea en el corazón de Quito.
            </p>
          </div>

          <div className="space-y-6">
            <h4 className="text-lg font-bold text-white uppercase tracking-wider">Dirección</h4>
            <div className="flex items-start space-x-3 text-gray-400">
              <MapPin className="w-5 h-5 flex-shrink-0 text-wine-red mt-1" />
              <p className="leading-relaxed">
                Alexander Von Humboldt N29-37<br />
                y Ernesto Noboa Caamaño,<br />
                170408, Quito, Ecuador
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="text-lg font-bold text-white uppercase tracking-wider">Horarios</h4>
            <div className="flex items-start space-x-3 text-gray-400">
              <Clock className="w-5 h-5 flex-shrink-0 text-wine-red mt-1" />
              <div className="leading-relaxed space-y-2">
                <p><span className="font-medium text-gray-300">Lunes a Sábado</span><br />9:00 AM - 9:00 PM</p>
                <p><span className="font-medium text-gray-300">Domingo</span><br />9:00 AM - 4:00 PM</p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="text-lg font-bold text-white uppercase tracking-wider">Contacto</h4>
            <div className="flex flex-col space-y-4">
              <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-3 hover:text-white transition-colors duration-200">
                <Phone className="w-5 h-5 text-wine-red" />
                <span>+593 96 402 0853</span>
              </a>
              <a href="mailto:batzeq@gmail.com" className="flex items-center space-x-3 hover:text-white transition-colors duration-200 text-gray-400">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-wine-red"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                <span>batzeq@gmail.com</span>
              </a>
              <div className="flex space-x-4 pt-2">
                <a 
                  href="https://www.instagram.com/batzeq.uio" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-wine-red hover:text-white transition-all duration-300"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a 
                  href="https://www.facebook.com/BatzeqCocinaArtesanal" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-wine-red hover:text-white transition-all duration-300"
                >
                  <Facebook className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col items-center justify-center text-sm font-light text-gray-500">
          <p className="mb-2">&copy; {new Date().getFullYear()} BATZEQ. Todos los derechos reservados.</p>
          <p>
            Creado por <a href="https://mantaiweb.com/" target="_blank" rel="noopener noreferrer" className="text-warm-yellow hover:underline font-medium">Mantai Web</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
