import React, { useState, useMemo } from 'react';
import { MOCK_INVENTORY } from '../constants';
import CarCard from './CarCard';
import { Filter, Search, X } from 'lucide-react';

const Inventory: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('Todos');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['Todos', ...Array.from(new Set(MOCK_INVENTORY.map(c => c.category)))];

  const filteredInventory = useMemo(() => {
    return MOCK_INVENTORY.filter(car => {
      const matchesCategory = activeCategory === 'Todos' || car.category === activeCategory;
      const matchesSearch = 
        car.make.toLowerCase().includes(searchQuery.toLowerCase()) || 
        car.model.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <section id="inventory" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-8">
          <div className="max-w-xl">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-4 tracking-tight">
              Inventario Exclusivo
            </h2>
            <p className="text-slate-600 text-lg leading-relaxed">
              Una selección curada de los vehículos más extraordinarios del mercado, revisados y certificados.
            </p>
          </div>
          
          <div className="w-full md:w-auto">
              {/* Search */}
            <div className="relative group w-full md:w-80">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-slate-400 group-focus-within:text-amber-600 transition-colors" />
                </div>
                <input
                  type="text"
                  placeholder="Buscar marca o modelo..."
                  className="w-full bg-white border border-slate-200 text-slate-900 rounded-2xl py-4 pl-12 pr-10 shadow-sm focus:outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 transition-all placeholder-slate-400 text-base"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                {searchQuery && (
                  <button 
                    onClick={() => setSearchQuery('')}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-slate-600"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
            </div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-3 mb-12 overflow-x-auto pb-4 scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-3 rounded-xl text-sm font-bold transition-all whitespace-nowrap shadow-sm border ${
                activeCategory === cat 
                  ? 'bg-slate-900 text-white border-slate-900 shadow-md scale-105' 
                  : 'bg-white text-slate-600 border-slate-200 hover:border-amber-500 hover:text-amber-600 hover:shadow-md'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        {filteredInventory.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredInventory.map((car, index) => (
              <div 
                key={`${car.id}-${activeCategory}-${searchQuery}`} 
                className="animate-fade-in-up" 
                style={{ animationDelay: `${index * 100}ms`, animationFillMode: 'both' }}
              >
                <CarCard car={car} />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-24 bg-white rounded-3xl border border-dashed border-slate-300 animate-fade-in-up shadow-sm">
            <div className="bg-slate-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Filter className="w-10 h-10 text-slate-400" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-2">No encontramos ese auto</h3>
            <p className="text-slate-500 max-w-xs mx-auto">Intenta buscar con otros términos o cambia la categoría seleccionada.</p>
            <button 
              onClick={() => {setSearchQuery(''); setActiveCategory('Todos');}}
              className="mt-6 text-amber-600 font-bold hover:text-amber-700 underline underline-offset-4"
            >
              Limpiar filtros
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Inventory;