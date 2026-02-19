import React from 'react';
import { Star, ShieldCheck, Award, Users } from 'lucide-react';
import { REVIEWS } from '../constants';

const TrustSection: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white border-t border-slate-100 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-amber-100/40 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20 border-b border-slate-100 pb-16">
          {[
            { icon: ShieldCheck, label: "Años de Experiencia", value: "15+" },
            { icon: Users, label: "Clientes Satisfechos", value: "2,500+" },
            { icon: Award, label: "Premios de la Industria", value: "12" },
            { icon: Star, label: "Calificación Google", value: "4.9/5" }
          ].map((stat, idx) => (
            <div key={idx} className="text-center group hover:-translate-y-1 transition-transform duration-300">
              <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-amber-50 transition-colors">
                <stat.icon className="w-8 h-8 text-amber-500" />
              </div>
              <div className="text-3xl font-bold text-slate-900 mb-1">{stat.value}</div>
              <div className="text-sm text-slate-500 uppercase tracking-wider font-semibold">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-4">Lo que dicen nuestros clientes</h2>
          <div className="w-24 h-1 bg-amber-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REVIEWS.map((review) => (
            <div key={review.id} className="bg-slate-50 p-8 rounded-2xl relative hover:shadow-lg transition-shadow duration-300 border border-slate-100">
              <div className="flex text-amber-500 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-slate-600 mb-6 italic leading-relaxed">"{review.comment}"</p>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center text-slate-600 font-bold">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <div className="font-bold text-slate-900">{review.name}</div>
                  <div className="text-xs text-slate-500 font-medium">{review.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default TrustSection;