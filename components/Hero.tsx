import React from 'react';
import { ChevronDown, ArrowRight } from 'lucide-react';

interface HeroProps {
  onScrollToInventory: () => void;
}

const Hero: React.FC<HeroProps> = ({ onScrollToInventory }) => {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1617788138017-80ad40651399?q=80&w=2070&auto=format&fit=crop" 
          alt="Luxury Car Lot" 
          className="w-full h-full object-cover"
        />
        {/* Gradient: Refined for better text legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/60 via-slate-900/30 to-slate-50"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto space-y-8 animate-fade-in-up">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-white tracking-tight drop-shadow-xl leading-tight">
          Tu próximo auto <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-amber-300 to-amber-500 font-serif italic">
            te espera.
          </span>
        </h1>
        
        <p className="text-lg md:text-2xl text-slate-100 font-medium max-w-2xl mx-auto drop-shadow-lg leading-relaxed opacity-90">
          Experimenta la fusión perfecta entre <span className="text-white font-bold">lujo</span>, <span className="text-white font-bold">potencia</span> y <span className="text-white font-bold">elegancia</span>. 
          Encuentra el vehículo que define tu estilo de vida.
        </p>

        <div className="flex flex-col sm:flex-row gap-5 justify-center items-center pt-10">
          <button 
            onClick={onScrollToInventory}
            className="group relative px-10 py-4 bg-amber-600 hover:bg-amber-500 text-white font-bold text-lg rounded-full transition-all duration-300 shadow-[0_10px_30px_rgba(217,119,6,0.4)] hover:shadow-[0_10px_40px_rgba(217,119,6,0.6)] hover:-translate-y-1 flex items-center gap-3"
          >
            Ver Inventario
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          
          <button className="px-10 py-4 border-2 border-white/30 hover:bg-white/10 text-white font-bold text-lg rounded-full backdrop-blur-md transition-all duration-300 hover:border-white/60">
            Cotizar Ahora
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 z-10 animate-bounce cursor-pointer opacity-70 hover:opacity-100 transition-opacity" onClick={onScrollToInventory}>
        <ChevronDown className="w-10 h-10 text-slate-800" />
      </div>
    </section>
  );
};

export default Hero;