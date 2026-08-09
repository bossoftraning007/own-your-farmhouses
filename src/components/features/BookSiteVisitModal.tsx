import React, { useState } from 'react';
import { Modal } from '../common/Modal';
import { Calendar as CalendarIcon, Clock, Car, Phone, User, CheckCircle2 } from 'lucide-react';
import { saveLead } from '../../utils/leadsStorage';
import { MAIN_WHATSAPP_NUMBER, buildWhatsAppUrl, getSiteVisitMessage } from '../../utils/whatsapp';

interface BookSiteVisitModalProps {
  isOpen: boolean;
  onClose: () => void;
  onShowToast: (msg: string) => void;
}

export const BookSiteVisitModal: React.FC<BookSiteVisitModalProps> = ({ isOpen, onClose, onShowToast }) => {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDateStr = tomorrow.toISOString().slice(0, 10);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState(minDateStr);
  const [time, setTime] = useState('11:00 AM');
  const [pickupRequired, setPickupRequired] = useState(true);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !date) {
      alert('Please fill out your Name, Phone Number, and Visit Date.');
      return;
    }

    // Save lead
    saveLead({
      name,
      phone,
      propertyInterest: 'Site Visit Booking',
      visitDate: date,
      visitTime: time,
      pickupRequired,
      source: 'site_visit',
    });

    setSubmitted(true);
    onShowToast('Site Visit Booked! Opening WhatsApp...');

    const waMsg = getSiteVisitMessage(name, date, time, pickupRequired, phone);
    window.open(buildWhatsAppUrl(waMsg, MAIN_WHATSAPP_NUMBER), '_blank');
  };

  const handleReset = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="📅 Book FREE Site Visit"
      subtitle="Complimentary Pick & Drop Available from Shamshabad Airport & ORR Exit 16"
    >
      {submitted ? (
        <div className="text-center py-8 space-y-4">
          <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto text-3xl">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h4 className="text-2xl font-black text-white">Site Visit Confirmed!</h4>
          <p className="text-sm text-slate-300 max-w-md mx-auto">
            Your slot for <strong className="text-emerald-400">{date} at {time}</strong> has been logged. Ganesh Sir will contact you to arrange pick &amp; drop.
          </p>
          <button
            onClick={handleReset}
            className="mt-6 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm"
          >
            Done
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
              Full Name *
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
              <input
                type="text"
                required
                placeholder="Ramesh Kumar"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:border-emerald-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
              Phone Number (WhatsApp) *
            </label>
            <div className="relative">
              <Phone className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
              <input
                type="tel"
                required
                placeholder="9876543210"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:border-emerald-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                Preferred Visit Date *
              </label>
              <div className="relative">
                <CalendarIcon className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
                <input
                  type="date"
                  required
                  min={minDateStr}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:border-emerald-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                Time Slot
              </label>
              <div className="relative">
                <Clock className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
                <select
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:border-emerald-500 focus:outline-none"
                >
                  <option value="09:00 AM">09:00 AM (Morning)</option>
                  <option value="11:00 AM">11:00 AM (Mid-Morning)</option>
                  <option value="02:00 PM">02:00 PM (Afternoon)</option>
                  <option value="04:30 PM">04:30 PM (Evening Sunset)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Pickup Checkbox */}
          <div className="bg-slate-950 border border-slate-800 p-4 rounded-xl flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Car className="w-5 h-5 text-amber-400" />
              <div>
                <span className="text-sm font-bold text-white block">Need Free Vehicle Pick &amp; Drop?</span>
                <span className="text-[11px] text-slate-400">Available from Airport, ORR Exit 16 or Kothur Town</span>
              </div>
            </div>
            <input
              type="checkbox"
              checked={pickupRequired}
              onChange={(e) => setPickupRequired(e.target.checked)}
              className="w-5 h-5 accent-emerald-500 rounded cursor-pointer"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black text-sm uppercase tracking-wider shadow-lg shadow-amber-500/20"
          >
            Confirm Site Visit Booking
          </button>
        </form>
      )}
    </Modal>
  );
};
