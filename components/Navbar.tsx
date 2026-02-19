import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Search } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Text color logic: White when at top (over dark hero), Dark when scrolled (over white navbar)
  const textColorClass = isScrolled ? 'text-slate-900' : 'text-white';
  const logoColorClass = isScrolled ? 'text-slate-900' : 'text-white';
  const buttonBorderClass = isScrolled ? 'border-amber-600 text-amber-600 hover:bg-amber-600 hover:text-white' : 'border-amber-500/50 text-amber-500 hover:bg-amber-500 hover:text-white';

  return (
    <nav 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex justify-between items-center">
        {/* Logo */}
        <div className={`text-2xl font-serif font-bold tracking-widest cursor-pointer ${logoColorClass}`}>
          AUTO<span className="text-amber-600">ELITE</span>
        </div>

        {/* Desktop Menu */}
        <div className={`hidden md:flex items-center space-x-8 text-sm font-medium ${textColorClass}`}>
          <a href="#" className="hover:text-amber-600 transition-colors">INICIO</a>
          <a href="#inventory" className="hover:text-amber-600 transition-colors">INVENTARIO</a>
          <a href="#about" className="hover:text-amber-600 transition-colors">NOSOTROS</a>
          <a href="#contact" className="hover:text-amber-600 transition-colors">CONTACTO</a>
        </div>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-4">
          <button className={`p-2 hover:text-amber-600 transition-colors ${textColorClass}`}>
            <Search className="w-5 h-5" />
          </button>
          <button className={`flex items-center gap-2 px-4 py-2 border rounded-full transition-all text-sm font-semibold ${buttonBorderClass}`}>
            <Phone className="w-4 h-4" />
            <span>099 123 4567</span>
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className={`md:hidden ${textColorClass}`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-white border-t border-slate-100 p-4 md:hidden flex flex-col space-y-4 shadow-xl">
          <a href="#" className="text-slate-900 hover:text-amber-600 py-2 font-medium">INICIO</a>
          <a href="#inventory" className="text-slate-900 hover:text-amber-600 py-2 font-medium">INVENTARIO</a>
          <a href="#about" className="text-slate-900 hover:text-amber-600 py-2 font-medium">NOSOTROS</a>
          <a href="#contact" className="text-slate-900 hover:text-amber-600 py-2 font-medium">CONTACTO</a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;