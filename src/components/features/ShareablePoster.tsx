import React from 'react';
import { QrCode, Copy, Share2, MessageSquare, Check } from 'lucide-react';
import { MAIN_WHATSAPP_NUMBER, buildWhatsAppUrl } from '../../utils/whatsapp';

interface ShareablePosterProps {
  onShowToast: (msg: string) => void;
}

export const ShareablePoster: React.FC<ShareablePosterProps> = ({ onShowToast }) => {
  const websiteUrl = 'https://own-your-farmhouse.vercel.app';
  const qrApiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(websiteUrl)}&color=0f172a&bgcolor=ffffff`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(websiteUrl);
    onShowToast('Website link copied to clipboard! Share on WhatsApp Status 🔥');
  };

  return (
    <section className="py-20 bg-slate-950 relative border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Container */}
        <div className="max-w-4xl mx-auto bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950/80 border border-emerald-500/40 rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden">
          
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            
            {/* Left Content */}
            <div className="space-y-4 text-center md:text-left">
              <span className="px-3.5 py-1 rounded-full text-xs font-black bg-amber-500 text-slate-950 uppercase tracking-wider">
                DIGITAL PASS &amp; SOCIAL SHARE
              </span>
              <h3 className="text-3xl sm:text-4xl font-black text-white leading-tight">
                Scan QR Code Or Share <br />
                <span className="text-emerald-400">Green Orchid Farm Land</span>
              </h3>
              <p className="text-sm text-slate-300 max-w-lg">
                Scan this QR code with any smartphone camera to immediately open our digital brochure and live project details!
              </p>

              <div className="pt-2 flex flex-wrap items-center justify-center md:justify-start gap-3">
                <button
                  onClick={handleCopyLink}
                  className="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-2 shadow-lg transition-transform active:scale-95"
                >
                  <Copy className="w-4 h-4" />
                  Copy Website Link
                </button>

                <a
                  href={`https://api.whatsapp.com/send?text=${encodeURIComponent(`Check out Green Orchid Farm Land - 1BHK Farmhouses at ₹21 Lakhs in Kothur, Hyderabad! Details: ${websiteUrl}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs flex items-center gap-2 transition-colors"
                >
                  <MessageSquare className="w-4 h-4 text-emerald-400" />
                  Share on WhatsApp Status
                </a>
              </div>
            </div>

            {/* Right QR Box */}
            <div className="bg-white p-5 rounded-3xl shadow-2xl shrink-0 text-center border-4 border-emerald-500/40">
              <img
                src={qrApiUrl}
                alt="Green Orchid Website QR Code"
                className="w-44 h-44 object-contain mx-auto"
              />
              <span className="text-[11px] font-black text-slate-900 block mt-2 uppercase tracking-widest">
                SCAN WITH PHONE
              </span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
