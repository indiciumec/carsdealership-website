import React from 'react';
import { Facebook, Instagram, Twitter, MapPin, Mail, Phone } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-slate-950 text-slate-300 py-16 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
        
        {/* Brand */}
        <div>
          <h2 className="text-2xl font-serif font-bold text-white tracking-widest mb-6">
            AUTO<span className="text-amber-500">ELITE</span>
          </h2>
          <p className="text-sm text-slate-500 leading-relaxed mb-6">
            Redefiniendo el estándar de lujo y servicio en la industria automotriz. 
            Tu satisfacción es nuestro motor.
          </p>
          <div className="flex gap-4">
            <a href="#" className="text-slate-400 hover:text-white transition-colors"><Facebook className="w-5 h-5"/></a>
            <a href="#" className="text-slate-400 hover:text-white transition-colors"><Instagram className="w-5 h-5"/></a>
            <a href="#" className="text-slate-400 hover:text-white transition-colors"><Twitter className="w-5 h-5"/></a>
          </div>
        </div>

        {/* Links */}
        <div>
          <h3 className="text-white font-bold mb-6">Navegación</h3>
          <ul className="space-y-3 text-sm">
            <li><a href="#" className="hover:text-amber-500 transition-colors">Inicio</a></li>
            <li><a href="#inventory" className="hover:text-amber-500 transition-colors">Inventario</a></li>
            <li><a href="#about" className="hover:text-amber-500 transition-colors">Nosotros</a></li>
            <li><a href="#" className="hover:text-amber-500 transition-colors">Financiamiento</a></li>
          </ul>
        </div>

        {/* Hours */}
        <div>
          <h3 className="text-white font-bold mb-6">Horarios</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex justify-between">
              <span>Lunes - Viernes</span>
              <span className="text-white">9:00 - 19:00</span>
            </li>
            <li className="flex justify-between">
              <span>Sábado</span>
              <span className="text-white">10:00 - 14:00</span>
            </li>
            <li className="flex justify-between">
              <span>Domingo</span>
              <span className="text-amber-500">Cita Previa</span>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-white font-bold mb-6">Contacto</h3>
          <ul className="space-y-4 text-sm">
            <li className="flex gap-3 items-start">
              <MapPin className="w-5 h-5 text-amber-500 shrink-0" />
              <span>Av. De los Granados y Eloy Alfaro, Quito, Ecuador</span>
            </li>
            <li className="flex gap-3 items-center">
              <Phone className="w-5 h-5 text-amber-500 shrink-0" />
              <span>+593 99 123 4567</span>
            </li>
            <li className="flex gap-3 items-center">
              <Mail className="w-5 h-5 text-amber-500 shrink-0" />
              <span>ventas@autoelite.ec</span>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-8 mt-12 border-t border-slate-900 text-center text-xs text-slate-600">
        &copy; {new Date().getFullYear()} AutoElite S.A. Todos los derechos reservados.
      </div>
    </footer>
  );
};

export default Footer;
