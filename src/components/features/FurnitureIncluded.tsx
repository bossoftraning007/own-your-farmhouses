import React from 'react';
import { furnitureData } from '../../data/furniture';
import { Gift, Check } from 'lucide-react';

export const FurnitureIncluded: React.FC = () => {
  return (
    <section id="furniture" className="py-20 bg-slate-900/60 relative border-t border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Banner Card */}
        <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950/60 rounded-3xl p-8 sm:p-12 border border-emerald-500/40 shadow-2xl relative overflow-hidden">
          
          <div className="absolute top-0 right-0 transform translate-x-8 -translate-y-8 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-col lg:flex-row items-center justify-between gap-8 mb-12">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 text-xs font-bold mb-3">
                <Gift className="w-4 h-4 text-amber-400" />
                100% FREE FURNISHED PACKAGE INCLUDED
              </div>
              <h3 className="text-3xl sm:text-4xl font-black text-white">
                8 Luxury Furniture Items <span className="text-emerald-400">Included FREE</span>
              </h3>
              <p className="text-slate-300 text-sm sm:text-base mt-2 max-w-2xl">
                Every farmhouse unit comes fully ready to move in with complete furniture and appliances at no extra cost.
              </p>
            </div>
            
            <div className="bg-emerald-950/80 border border-emerald-500/40 px-6 py-4 rounded-2xl text-center shrink-0">
              <span className="text-xs uppercase tracking-widest text-slate-400 font-bold block">Worth ₹1.5 Lakhs</span>
              <span className="text-3xl font-black text-amber-400">INCLUDED FREE</span>
            </div>
          </div>

          {/* 8 Items Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {furnitureData.map((item, idx) => (
              <div
                key={idx}
                className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 flex items-center gap-3 hover:border-emerald-500/50 transition-all hover:scale-105"
              >
                <span className="text-3xl shrink-0">{item.icon}</span>
                <div>
                  <h4 className="text-sm font-bold text-white leading-tight">{item.name}</h4>
                  <span className="text-[11px] text-emerald-400 font-medium">{item.qty}</span>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
