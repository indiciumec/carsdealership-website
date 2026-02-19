import React from 'react';
import { Car } from '../types';
import { Gauge, Fuel, Calendar, ArrowUpRight, CheckCircle2 } from 'lucide-react';

interface CarCardProps {
  car: Car;
}

const CarCard: React.FC<CarCardProps> = ({ car }) => {
  return (
    <div className="group relative bg-white rounded-3xl overflow-hidden border border-slate-100 hover:border-amber-200 transition-all duration-500 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] hover:-translate-y-2 flex flex-col h-full">
      {/* Image Container */}
      <div className="relative h-64 overflow-hidden">
        <img 
          src={car.image} 
          alt={`${car.make} ${car.model}`}
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60"></div>
        
        {/* Top Badges */}
        <div className="absolute top-4 left-4 flex gap-2">
             <div className="bg-white/95 backdrop-blur-md text-slate-900 text-[10px] font-extrabold px-3 py-1.5 rounded-full uppercase tracking-wider shadow-lg flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3 text-green-500" />
              Certificado
            </div>
        </div>
        <div className="absolute top-4 right-4">
            <div className="bg-slate-900/90 backdrop-blur-md text-white text-[10px] font-extrabold px-3 py-1.5 rounded-full uppercase tracking-wider shadow-lg border border-white/10">
              {car.category}
            </div>
        </div>

        {/* Price on Image (More Premium Feel) */}
        <div className="absolute bottom-4 left-4">
             <p className="text-slate-300 text-xs font-medium uppercase tracking-wider mb-0.5">Precio de Contado</p>
             <p className="text-2xl font-serif font-bold text-white tracking-wide">
                ${car.price.toLocaleString()}
             </p>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-grow">
        <div className="mb-6">
          <h3 className="text-amber-600 text-xs font-bold uppercase tracking-widest mb-1">{car.make}</h3>
          <h2 className="text-xl font-bold text-slate-900 leading-tight group-hover:text-amber-600 transition-colors">
            {car.model}
          </h2>
        </div>

        {/* Specs Grid */}
        <div className="grid grid-cols-3 gap-2 mb-6 bg-slate-50 rounded-2xl p-3 border border-slate-100">
          <div className="flex flex-col items-center justify-center text-center">
            <Calendar className="w-4 h-4 text-slate-400 mb-1.5" />
            <span className="text-xs text-slate-900 font-bold">{car.year}</span>
            <span className="text-[10px] text-slate-500 uppercase">Año</span>
          </div>
          <div className="flex flex-col items-center justify-center text-center border-l border-slate-200 pl-2">
            <Gauge className="w-4 h-4 text-slate-400 mb-1.5" />
            <span className="text-xs text-slate-900 font-bold">{car.mileage.toLocaleString()}</span>
            <span className="text-[10px] text-slate-500 uppercase">km</span>
          </div>
          <div className="flex flex-col items-center justify-center text-center border-l border-slate-200 pl-2">
            <Fuel className="w-4 h-4 text-slate-400 mb-1.5" />
            <span className="text-xs text-slate-900 font-bold">{car.fuelType}</span>
            <span className="text-[10px] text-slate-500 uppercase">Motor</span>
          </div>
        </div>

        <div className="mt-auto pt-2">
            <button className="w-full bg-slate-900 hover:bg-amber-600 text-white font-bold py-3.5 rounded-xl transition-all duration-300 flex justify-center items-center gap-2 group/btn shadow-xl shadow-slate-900/10">
            Ver Detalles
            <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
            </button>
        </div>
      </div>
    </div>
  );
};

export default CarCard;