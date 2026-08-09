import React, { useState } from 'react';
import { Send, Phone, User, Mail, MessageSquare, CheckCircle2 } from 'lucide-react';
import { saveLead } from '../../utils/leadsStorage';
import { MAIN_WHATSAPP_NUMBER, buildWhatsAppUrl, getGeneralInquiryMessage } from '../../utils/whatsapp';

interface ContactFormProps {
  onShowToast: (msg: string) => void;
}

export const ContactForm: React.FC<ContactFormProps> = ({ onShowToast }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    propertyInterest: '1BHK Farmhouse (₹21L)',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      alert('Please enter your Name and Phone Number.');
      return;
    }

    // Save Lead locally for Ganesh Sir & Prem
    saveLead({
      name: formData.name,
      phone: formData.phone,
      email: formData.email,
      propertyInterest: formData.propertyInterest,
      message: formData.message,
      source: 'contact_form',
    });

    setSubmitted(true);
    onShowToast('Inquiry recorded! Redirecting to WhatsApp...');

    // Trigger WhatsApp deep link
    const waMsg = getGeneralInquiryMessage(
      formData.name,
      formData.phone,
      `Interested in: ${formData.propertyInterest}. Note: ${formData.message || 'Please call me back.'}`
    );
    window.open(buildWhatsAppUrl(waMsg, MAIN_WHATSAPP_NUMBER), '_blank');
  };

  return (
    <section id="contact" className="py-20 bg-slate-950 relative border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Info Card (5 cols) */}
          <div className="lg:col-span-5">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-400 bg-emerald-950/80 px-4 py-1.5 rounded-full border border-emerald-800">
              DIRECT DEVELOPER DESK
            </span>

            <h2 className="text-3xl sm:text-5xl font-black text-white mt-4 mb-6 leading-tight">
              Get Instant Farmhouse Details &amp; Pricing
            </h2>

            <p className="text-slate-300 text-base leading-relaxed mb-8">
              Fill in your contact details to receive full brochure, layout PDF, pricing chart, and spot registration discount details directly on WhatsApp!
            </p>

            {/* Quick Contact Badges */}
            <div className="space-y-4">
              <div className="flex items-center gap-4 bg-slate-900 border border-slate-800 p-4 rounded-2xl">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center text-xl shrink-0">
                  📞
                </div>
                <div>
                  <span className="text-xs text-slate-400 block uppercase font-semibold">Direct Call</span>
                  <a href="tel:+919505903371" className="text-base font-extrabold text-white hover:text-emerald-400 transition-colors">
                    +91 9505903371 (R. Ganesh)
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 bg-slate-900 border border-slate-800 p-4 rounded-2xl">
                <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center text-xl shrink-0">
                  📱
                </div>
                <div>
                  <span className="text-xs text-slate-400 block uppercase font-semibold">Alternative Inquiry Line</span>
                  <a href="tel:9849754071" className="text-base font-extrabold text-white hover:text-amber-400 transition-colors">
                    +91 9849754071
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Card (7 cols) */}
          <div className="lg:col-span-7 bg-slate-900 border border-slate-800 p-8 sm:p-10 rounded-3xl shadow-2xl relative overflow-hidden">
            
            <div className="absolute top-0 right-0 w-40 h-40 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

            <h3 className="text-2xl font-black text-white mb-2">
              Send Property Inquiry
            </h3>
            <p className="text-xs text-slate-400 mb-8">
              We respect your privacy. Zero spam calls. Instant response guaranteed.
            </p>

            {submitted ? (
              <div className="bg-emerald-950/80 border border-emerald-500/50 p-8 rounded-2xl text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                <h4 className="text-xl font-bold text-white">Thank You! Inquiry Sent</h4>
                <p className="text-sm text-slate-300">
                  Ganesh Sir will contact you shortly. WhatsApp conversation tab has been opened.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-4 px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-xs font-bold text-emerald-400 rounded-xl"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                
                {/* Name */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                    Full Name *
                  </label>
                  <div className="relative">
                    <User className="w-5 h-5 text-slate-500 absolute left-3.5 top-3.5" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ramesh Kumar"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-11 pr-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                </div>

                {/* Phone & Email Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                      Phone Number *
                    </label>
                    <div className="relative">
                      <Phone className="w-5 h-5 text-slate-500 absolute left-3.5 top-3.5" />
                      <input
                        type="tel"
                        required
                        placeholder="e.g. 9876543210"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-11 pr-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                      Email Address (Optional)
                    </label>
                    <div className="relative">
                      <Mail className="w-5 h-5 text-slate-500 absolute left-3.5 top-3.5" />
                      <input
                        type="email"
                        placeholder="ramesh@gmail.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-11 pr-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-500"
                      />
                    </div>
                  </div>
                </div>

                {/* Property Preference */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                    Property Interest
                  </label>
                  <select
                    value={formData.propertyInterest}
                    onChange={(e) => setFormData({ ...formData, propertyInterest: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-500"
                  >
                    <option value="1BHK Farmhouse (₹21L)">1BHK Farmhouse Land — ₹21,00,000 (121 sq.yds)</option>
                    <option value="2BHK Villa Farmhouse (₹35L)">2BHK Villa Farmhouse — ₹35,00,000 (242 sq.yds)</option>
                    <option value="General Site Visit">General Site Visit &amp; Layout Plan</option>
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                    Specific Query / Message
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Tell us when you want to visit or ask any question..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-white font-black text-sm uppercase tracking-wider shadow-xl shadow-emerald-900/50 flex items-center justify-center gap-2 transition-transform active:scale-95"
                >
                  <Send className="w-4 h-4" />
                  Submit Inquiry via WhatsApp
                </button>

              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};
