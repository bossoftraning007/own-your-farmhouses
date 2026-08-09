import React from 'react';
import { testimonialsData } from '../../data/testimonials';
import { Star, Quote, CheckCircle2 } from 'lucide-react';

export const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-20 bg-slate-950 relative border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-400 bg-emerald-950/80 px-4 py-1.5 rounded-full border border-emerald-800">
            BUYER TRUST &amp; FEEDBACK
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-white mt-4 mb-4">
            What Our Plot Owners Say
          </h2>
          <p className="text-base text-slate-400">
            Read real experiences from families who purchased farmhouse plots at Green Orchid Farm Land.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonialsData.map((item) => (
            <div
              key={item.id}
              className="bg-slate-900 border border-slate-800 p-8 rounded-3xl relative flex flex-col justify-between hover:border-emerald-500/50 transition-all hover:-translate-y-1 shadow-xl"
            >
              <Quote className="w-10 h-10 text-emerald-500/20 absolute top-6 right-6" />

              <div>
                {/* Stars */}
                <div className="flex items-center gap-1 text-amber-400 mb-4">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>

                <p className="text-sm text-slate-300 leading-relaxed italic mb-6">
                  "{item.comment}"
                </p>
              </div>

              <div className="pt-4 border-t border-slate-800/80">
                <h4 className="text-base font-extrabold text-white">{item.name}</h4>
                <p className="text-xs text-slate-400">{item.location}</p>
                <div className="mt-2 flex items-center gap-1.5 text-[11px] font-semibold text-emerald-400 bg-emerald-950/80 px-2.5 py-1 rounded-full w-fit border border-emerald-900">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {item.unitPurchased}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
