import React, { useState } from 'react';
import { Phone, MessageSquare, MapPin, ShieldCheck, Lock } from 'lucide-react';
import { MAIN_WHATSAPP_NUMBER, DIRECT_PHONE_NUMBER, INQUIRY_PHONE_NUMBER, buildWhatsAppUrl } from '../../utils/whatsapp';

interface FooterProps {
  onOpenAdmin: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenAdmin }) => {
  const [clickCount, setClickCount] = useState(0);

  const handleAdminTrigger = () => {
    const next = clickCount + 1;
    setClickCount(next);
    if (next >= 3) {
      setClickCount(0);
      onOpenAdmin();
    }
  };

  return (
    <footer className="bg-navy-950 border-t border-slate-900 pt-16 pb-12 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-16">
          
          {/* Col 1: Brand Info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gold-500 text-navy-950 flex items-center justify-center text-xl font-bold">
                🏡
              </div>
              <span className="font-serif text-xl font-bold text-white tracking-wide">
                OWN YOUR <span className="text-gold-500">FARMHOUSE</span>
              </span>
            </div>
            <p className="text-xs leading-[1.7] mb-4 text-slate-300">
              Green Orchid Farm Land by Bright Properties — Premium HMDA Approved 5.5-acre gated farmhouse community near Kothur &amp; JP Dargah, Hyderabad.
            </p>
            <div className="flex items-center gap-2 text-xs font-semibold text-gold-400 bg-navy-900 border border-gold-500/30 px-3 py-2 rounded-xl w-fit">
              <ShieldCheck className="w-4 h-4 text-gold-400" />
              100% HMDA Approved Layout
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 className="text-white font-serif font-bold text-base mb-4 uppercase tracking-wider text-xs">
              Quick Navigation
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li><a href="#properties" className="hover:text-gold-400 transition-colors">1BHK Farmhouse Unit &amp; Pricing</a></li>
              <li><a href="#gallery" className="hover:text-gold-400 transition-colors">Property Photo Gallery</a></li>
              <li><a href="#amenities" className="hover:text-gold-400 transition-colors">12 Resort Amenities</a></li>
              <li><a href="#location" className="hover:text-gold-400 transition-colors">Distance &amp; Map Location</a></li>
              <li><a href="#legal" className="hover:text-gold-400 transition-colors">Pattadar Passbook &amp; Legal</a></li>
            </ul>
          </div>

          {/* Col 3: Property Address */}
          <div>
            <h4 className="text-white font-serif font-bold text-base mb-4 uppercase tracking-wider text-xs">
              Site Location
            </h4>
            <div className="flex items-start gap-3 text-xs leading-[1.7] mb-3">
              <MapPin className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" />
              <p>
                Green Orchid Farm Land,<br />
                Near JP Dargah, Inmulanarva Village,<br />
                Kothur Mandal, NH-44 Bangalore Highway,<br />
                Telangana - 509228.
              </p>
            </div>
            <p className="text-[11px] text-slate-500">
              Only 15 mins from Shamshabad Airport &amp; ORR Exit 16.
            </p>
          </div>

          {/* Col 4: Contact & Director */}
          <div>
            <h4 className="text-white font-serif font-bold text-base mb-4 uppercase tracking-wider text-xs">
              Direct Contact
            </h4>
            <div className="space-y-3">
              <p className="text-sm font-semibold text-white">
                R. Ganesh <span className="text-xs font-normal text-gold-400 block">(Marketing Director)</span>
              </p>

              <a
                href={`tel:${DIRECT_PHONE_NUMBER}`}
                className="flex items-center gap-3 text-xs text-slate-300 hover:text-white group"
              >
                <div className="w-8 h-8 rounded-lg bg-navy-900 flex items-center justify-center text-gold-400 border border-slate-800">
                  <Phone className="w-4 h-4" />
                </div>
                <span>{DIRECT_PHONE_NUMBER}</span>
              </a>

              <a
                href={`tel:${INQUIRY_PHONE_NUMBER}`}
                className="flex items-center gap-3 text-xs text-slate-300 hover:text-white group"
              >
                <div className="w-8 h-8 rounded-lg bg-navy-900 flex items-center justify-center text-amber-400 border border-slate-800">
                  <Phone className="w-4 h-4" />
                </div>
                <span>+91 {INQUIRY_PHONE_NUMBER}</span>
              </a>

              <a
                href={buildWhatsAppUrl("Hello Ganesh Sir, I want to book a site visit for Green Orchid Farm Land.", MAIN_WHATSAPP_NUMBER)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs text-gold-400 font-bold hover:underline pt-1"
              >
                <MessageSquare className="w-4 h-4" />
                Chat on WhatsApp Now
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>© {new Date().getFullYear()} OWN YOUR FARMHOUSE • Bright Properties. All Rights Reserved.</p>
          
          <div className="flex items-center gap-4">
            <span className="text-slate-500">
              Designed &amp; Built with ❤️ by <strong className="text-slate-300">Prem Charan Tej</strong>
            </span>
            
            <button
              onClick={handleAdminTrigger}
              className="text-slate-700 hover:text-slate-500 transition-colors p-1"
              title="Admin Lead Access (Click 3 times)"
            >
              <Lock className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
