import React from 'react';
import { amenitiesData } from '../../data/amenities';
import { Sparkles } from 'lucide-react';

export const Amenities: React.FC = () => {
  return (
    <section id="amenities" className="py-20 bg-slate-900/40 relative border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-400 bg-emerald-950/80 px-4 py-1.5 rounded-full border border-emerald-800">
            WORLD CLASS INFRASTRUCTURE
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-white mt-4 mb-4">
            12 Premium Amenities Included
          </h2>
          <p className="text-base text-slate-400">
            Green Orchid Farm Land offers a complete resort lifestyle with 24/7 security, lush parks, and recreational zones.
          </p>
        </div>

        {/* 12 Amenities Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {amenitiesData.map((amenity) => (
            <div
              key={amenity.id}
              className="bg-slate-900/90 border border-slate-800 p-6 rounded-3xl hover:border-emerald-500/50 hover:bg-slate-850 transition-all hover:-translate-y-1.5 group shadow-lg"
            >
              <div className="w-14 h-14 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-center text-3xl mb-4 group-hover:scale-110 group-hover:border-emerald-500/40 transition-transform">
                {amenity.icon}
              </div>
              <h3 className="text-lg font-extrabold text-white mb-1 group-hover:text-emerald-400 transition-colors">
                {amenity.name}
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                {amenity.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="mt-12 text-center bg-slate-900/80 border border-emerald-900/40 p-6 rounded-2xl max-w-3xl mx-auto flex items-center justify-center gap-3">
          <Sparkles className="w-5 h-5 text-amber-400" />
          <span className="text-sm font-semibold text-slate-300">
            All amenities managed under <strong className="text-emerald-400">2 Years FREE Maintenance</strong> by Bright Properties management team!
          </span>
        </div>

      </div>
    </section>
  );
};
