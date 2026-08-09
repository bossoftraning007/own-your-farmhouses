import React, { useState } from 'react';
import { Modal } from '../common/Modal';
import { formatCurrency } from '../../utils/formatters';

interface EmiCalculatorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const EmiCalculatorModal: React.FC<EmiCalculatorModalProps> = ({ isOpen, onClose }) => {
  const [totalPrice, setTotalPrice] = useState<number>(2100000);
  const [downPaymentPct, setDownPaymentPct] = useState<number>(20);
  const [interestRate, setInterestRate] = useState<number>(8.5);
  const [tenureYears, setTenureYears] = useState<number>(10);

  const downPayment = (totalPrice * downPaymentPct) / 100;
  const loanAmount = totalPrice - downPayment;
  
  const monthlyRate = interestRate / 12 / 100;
  const totalMonths = tenureYears * 12;

  const monthlyEmi = monthlyRate > 0
    ? (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) / (Math.pow(1 + monthlyRate, totalMonths) - 1)
    : loanAmount / totalMonths;

  const totalPayment = monthlyEmi * totalMonths;
  const totalInterest = totalPayment - loanAmount;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="🧮 Interactive EMI Financial Calculator"
      subtitle="Plan your budget & calculate monthly installment for Green Orchid Farm Land"
    >
      <div className="space-y-6">
        
        {/* Preset Selectors */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
            Select Unit Package
          </label>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => setTotalPrice(2100000)}
              className={`p-3 rounded-xl border text-left text-xs font-bold transition-all ${totalPrice === 2100000 ? 'bg-navy-950 border-gold-500 text-gold-400' : 'bg-navy-900 border-slate-800 text-slate-400'}`}
            >
              1BHK Farmhouse (₹21L)
            </button>
            <button
              onClick={() => setTotalPrice(1800000)}
              className={`p-3 rounded-xl border text-left text-xs font-bold transition-all ${totalPrice === 1800000 ? 'bg-navy-950 border-gold-500 text-gold-400' : 'bg-navy-900 border-slate-800 text-slate-400'}`}
            >
              121 Sq.Yd Farm Plot (₹18L)
            </button>
          </div>
        </div>

        {/* Down Payment % Slider */}
        <div>
          <div className="flex justify-between items-center mb-1 text-xs">
            <span className="font-bold text-slate-300">Down Payment ({downPaymentPct}%):</span>
            <span className="font-bold text-gold-400">{formatCurrency(downPayment)}</span>
          </div>
          <input
            type="range"
            min={10}
            max={50}
            step={5}
            value={downPaymentPct}
            onChange={(e) => setDownPaymentPct(Number(e.target.value))}
            className="w-full accent-gold-500 cursor-pointer"
          />
        </div>

        {/* Tenure Slider */}
        <div>
          <div className="flex justify-between items-center mb-1 text-xs">
            <span className="font-bold text-slate-300">Loan Tenure:</span>
            <span className="font-bold text-slate-200">{tenureYears} Years ({totalMonths} Months)</span>
          </div>
          <input
            type="range"
            min={3}
            max={20}
            step={1}
            value={tenureYears}
            onChange={(e) => setTenureYears(Number(e.target.value))}
            className="w-full accent-amber-500 cursor-pointer"
          />
        </div>

        {/* Interest Rate Slider */}
        <div>
          <div className="flex justify-between items-center mb-1 text-xs">
            <span className="font-bold text-slate-300">Interest Rate (% p.a.):</span>
            <span className="font-bold text-slate-200">{interestRate}%</span>
          </div>
          <input
            type="range"
            min={7}
            max={12}
            step={0.25}
            value={interestRate}
            onChange={(e) => setInterestRate(Number(e.target.value))}
            className="w-full accent-slate-400 cursor-pointer"
          />
        </div>

        {/* EMI Result Display Box */}
        <div className="bg-gradient-to-br from-navy-950 to-navy-900 border border-gold-500/40 p-6 rounded-2xl text-center space-y-3 shadow-inner">
          <span className="text-xs uppercase tracking-widest text-slate-400 font-bold">Estimated Monthly EMI</span>
          <div className="font-serif text-4xl font-black text-gold-400">
            {formatCurrency(Math.round(monthlyEmi))}<span className="text-sm font-sans font-normal text-slate-400">/month</span>
          </div>

          <div className="grid grid-cols-3 gap-2 pt-4 border-t border-slate-800 text-xs">
            <div>
              <span className="text-[10px] text-slate-400 block uppercase">Loan Principal</span>
              <span className="font-bold text-white">{formatCurrency(loanAmount)}</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 block uppercase">Total Interest</span>
              <span className="font-bold text-slate-300">{formatCurrency(Math.round(totalInterest))}</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 block uppercase">Total Payable</span>
              <span className="font-bold text-gold-400">{formatCurrency(Math.round(totalPayment))}</span>
            </div>
          </div>
        </div>

        <p className="text-[11px] text-slate-500 text-center">
          * Note: Calculated for illustrative purposes based on standard banking rates. Spot registration offers available.
        </p>

      </div>
    </Modal>
  );
};
