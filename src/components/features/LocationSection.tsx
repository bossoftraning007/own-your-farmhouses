import React from 'react';
import { locationAdvantagesData } from '../../data/locationAdvantages';
import { MapPin, Navigation, Clock } from 'lucide-react';

export const LocationSection: React.FC = () => {
  return (
    <section id="location" className="py-20 bg-slate-950 relative border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-400 bg-emerald-950/80 px-4 py-1.5 rounded-full border border-emerald-800">
            PRIME GROWTH CORRIDOR
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-white mt-4 mb-4">
            Strategic Location Advantages
          </h2>
          <p className="text-base text-slate-400">
            Situated near JP Dargah, Inmulanarva Village, Kothur Mandal on NH-44 Bangalore Highway — rapidly appreciating tech & industrial hub.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Distance Cards Grid (7 cols) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {locationAdvantagesData.map((adv) => (
              <div
                key={adv.id}
                className="bg-slate-900 border border-slate-800 p-5 rounded-2xl flex items-start gap-4 hover:border-emerald-500/50 transition-all hover:bg-slate-850"
              >
                <div className="w-12 h-12 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center text-2xl shrink-0">
                  {adv.icon}
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-white leading-tight">
                    {adv.place}
                  </h3>
                  <div className="flex items-center gap-3 mt-2 text-xs">
                    <span className="font-bold text-amber-400 bg-amber-950/60 border border-amber-800/60 px-2 py-0.5 rounded-md flex items-center gap-1">
                      <Navigation className="w-3 h-3" />
                      {adv.distance}
                    </span>
                    <span className="text-slate-400 flex items-center gap-1">
                      <Clock className="w-3 h-3 text-emerald-400" />
                      {adv.time}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Google Maps Embed Container (5 cols) */}
          <div className="lg:col-span-5 bg-slate-900 border border-slate-800 p-4 rounded-3xl overflow-hidden shadow-2xl flex flex-col justify-between h-full min-h-[380px]">
            <div className="flex items-center justify-between px-2 mb-3">
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-emerald-400" />
                <span className="text-sm font-bold text-white">Google Maps Navigation</span>
              </div>
              <span className="text-[10px] uppercase tracking-wider text-emerald-400 font-bold bg-emerald-950 px-2 py-0.5 rounded">
                Verified Map
              </span>
            </div>

            <div className="w-full h-80 rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 relative">
              <iframe
                title="Green Orchid Farm Land Google Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3813.567085714777!2d78.2917723!3d17.1189444!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcbb51c6c5a089d%3A0x6b19a1db4cf8383c!2sJP%20Dargah%20Kothur!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full filter contrast-125 saturate-110"
              />
            </div>

            <p className="text-xs text-slate-400 text-center mt-3">
              📍 Inmulanarva Village, Near JP Dargah, Kothur Mandal, NH-44 Hyderabad.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};
