import React from 'react';
import { legalDocsData } from '../../data/legalDocs';
import { ShieldCheck, FileCheck } from 'lucide-react';

export const LegalDocSection: React.FC = () => {
  return (
    <section id="legal" className="py-20 bg-slate-900/60 relative border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-400 bg-emerald-950/80 px-4 py-1.5 rounded-full border border-emerald-800">
            100% TRANSPARENT LAND TITLE
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-white mt-4 mb-4">
            Legal &amp; Documentation Guarantees
          </h2>
          <p className="text-base text-slate-400">
            Invest with complete security. Every plot in Green Orchid comes with government approvals and clear legal records.
          </p>
        </div>

        {/* 6 Points Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {legalDocsData.map((doc) => (
            <div
              key={doc.id}
              className="bg-slate-900 border border-slate-800 p-6 rounded-3xl relative overflow-hidden group hover:border-emerald-500/50 transition-all hover:-translate-y-1"
            >
              <div className="flex items-center justify-between gap-3 mb-4">
                <span className="text-3xl">{doc.icon}</span>
                <span className="text-[10px] font-black uppercase tracking-wider text-emerald-400 bg-emerald-950 border border-emerald-800/80 px-2.5 py-1 rounded-full">
                  {doc.badgeText}
                </span>
              </div>

              <h3 className="text-xl font-black text-white mb-2 group-hover:text-emerald-400 transition-colors">
                {doc.title}
              </h3>

              <p className="text-xs text-slate-400 leading-relaxed">
                {doc.description}
              </p>
            </div>
          ))}
        </div>

        {/* Guarantee Banner */}
        <div className="mt-12 bg-gradient-to-r from-emerald-950 via-slate-900 to-slate-900 border border-emerald-500/40 p-8 rounded-3xl text-center max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="flex items-center gap-4 text-left">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500 text-slate-950 flex items-center justify-center shrink-0">
              <FileCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-lg font-bold text-white">Need legal document verification?</h4>
              <p className="text-xs text-slate-300">We provide link documents and legal opinion certificates upon site visit request.</p>
            </div>
          </div>
          <a
            href="https://wa.me/919505903371?text=Hello%20Ganesh%20Sir%2C%20please%20send%20me%20legal%20documents%20and%20HMDA%20approval%20copies."
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider shrink-0 transition-transform active:scale-95"
          >
            Request Document Copies
          </a>
        </div>

      </div>
    </section>
  );
};
