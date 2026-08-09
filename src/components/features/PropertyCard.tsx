import React from 'react';
import { PropertyUnit } from '../../types';
import { formatCurrency } from '../../utils/formatters';
import { MAIN_WHATSAPP_NUMBER, buildWhatsAppUrl, getPropertyInquiryMessage } from '../../utils/whatsapp';
import { CheckCircle2, MessageSquare, Calendar, Calculator } from 'lucide-react';

interface PropertyCardProps {
  property: PropertyUnit;
  onOpenBookVisit: () => void;
  onOpenEmi: () => void;
}

export const PropertyCard: React.FC<PropertyCardProps> = ({ property, onOpenBookVisit, onOpenEmi }) => {
  const isBestDeal = property.highlight === 'BEST DEAL';

  return (
    <div className={`relative bg-navy-900 rounded-3xl p-6 sm:p-8 border ${isBestDeal ? 'border-gold-500/80 shadow-2xl shadow-gold-500/10' : 'border-slate-800'} flex flex-col justify-between transition-all hover:border-gold-400 group`}>
      
      {/* Top Badges */}
      <div>
        <div className="flex items-center justify-between gap-2 mb-4">
          <span className={`px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider ${isBestDeal ? 'bg-gold-500 text-navy-950' : 'bg-navy-800 text-gold-400 border border-gold-500/40'}`}>
            {property.badge}
          </span>
          <span className="text-xs font-medium text-slate-400 bg-navy-800 px-3 py-1 rounded-full border border-slate-700/50">
            {property.tag}
          </span>
        </div>

        <h3 className="font-serif text-2xl font-extrabold text-white mb-2 group-hover:text-gold-400 transition-colors tracking-wide">
          {property.name}
        </h3>

        <p className="text-xs text-slate-300 mb-6 leading-[1.7]">
          {property.description}
        </p>

        {/* Price Tag */}
        <div className="mb-6 bg-navy-950/80 p-4 rounded-2xl border border-gold-500/20 flex items-baseline justify-between">
          <div>
            <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider">Special Price</span>
            <span className="font-serif text-3xl font-black text-gold-400">
              {formatCurrency(property.price)}
            </span>
          </div>
          {property.originalPrice && (
            <span className="text-xs text-slate-500 line-through font-medium">
              {formatCurrency(property.originalPrice)}
            </span>
          )}
        </div>

        {/* Key Specs */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="bg-navy-800/80 p-3 rounded-xl border border-slate-700/40">
            <span className="text-[10px] text-slate-400 block uppercase tracking-wider">Plot Size</span>
            <span className="text-xs font-bold text-white">{property.plotSize}</span>
          </div>
          <div className="bg-navy-800/80 p-3 rounded-xl border border-slate-700/40">
            <span className="text-[10px] text-slate-400 block uppercase tracking-wider">Construction</span>
            <span className="text-xs font-bold text-white">{property.houseSize}</span>
          </div>
        </div>

        {/* Feature Checkmarks */}
        <ul className="space-y-2.5 mb-8">
          {property.features.map((feat, idx) => (
            <li key={idx} className="flex items-center gap-2.5 text-xs text-slate-300 leading-[1.7]">
              <CheckCircle2 className="w-4 h-4 text-gold-400 shrink-0" />
              <span>{feat}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Card Footer Actions */}
      <div className="space-y-3 pt-4 border-t border-slate-800">
        <a
          href={buildWhatsAppUrl(getPropertyInquiryMessage(property.name, formatCurrency(property.price)), MAIN_WHATSAPP_NUMBER)}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-3.5 rounded-xl bg-gradient-to-r from-gold-500 to-amber-500 hover:from-gold-400 hover:to-amber-400 text-navy-950 font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-gold-500/20 transition-transform active:scale-95"
        >
          <MessageSquare className="w-4 h-4" />
          Book {property.name}
        </a>

        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={onOpenBookVisit}
            className="py-2.5 px-3 rounded-xl bg-navy-800 hover:bg-navy-700 text-slate-200 font-bold text-[11px] uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors border border-slate-700/60"
          >
            <Calendar className="w-3.5 h-3.5 text-gold-400" />
            Book Visit
          </button>
          <button
            onClick={onOpenEmi}
            className="py-2.5 px-3 rounded-xl bg-navy-800 hover:bg-navy-700 text-slate-200 font-bold text-[11px] uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors border border-slate-700/60"
          >
            <Calculator className="w-3.5 h-3.5 text-emerald-400" />
            EMI Calculator
          </button>
        </div>
      </div>

    </div>
  );
};
