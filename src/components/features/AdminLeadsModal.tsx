import React, { useState, useEffect } from 'react';
import { Modal } from '../common/Modal';
import { Lead } from '../../types';
import { getStoredLeads, clearAllLeads, exportLeadsToCSV } from '../../utils/leadsStorage';
import { Download, Trash2, Shield, RefreshCw } from 'lucide-react';

interface AdminLeadsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onShowToast: (msg: string) => void;
}

export const AdminLeadsModal: React.FC<AdminLeadsModalProps> = ({ isOpen, onClose, onShowToast }) => {
  const [leads, setLeads] = useState<Lead[]>([]);

  const loadLeads = () => {
    setLeads(getStoredLeads());
  };

  useEffect(() => {
    if (isOpen) {
      loadLeads();
    }
  }, [isOpen]);

  const handleClear = () => {
    if (confirm('Are you sure you want to clear all stored leads? This action cannot be undone.')) {
      clearAllLeads();
      loadLeads();
      onShowToast('All local leads cleared.');
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="🔐 Admin Lead Management Desk"
      subtitle="Private lead tracker for R. Ganesh Sir & Prem Charan Tej"
    >
      <div className="space-y-4">
        
        <div className="flex items-center justify-between bg-slate-950 p-4 rounded-xl border border-slate-800">
          <div>
            <span className="text-xs text-slate-400 font-bold block uppercase">Total Captured Leads</span>
            <span className="text-2xl font-black text-emerald-400">{leads.length} Leads</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={loadLeads}
              className="p-2.5 rounded-lg bg-slate-900 text-slate-300 hover:text-white border border-slate-800"
              title="Refresh"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
            <button
              onClick={exportLeadsToCSV}
              disabled={leads.length === 0}
              className="px-4 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-bold text-xs flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              Export CSV
            </button>
            <button
              onClick={handleClear}
              disabled={leads.length === 0}
              className="p-2.5 rounded-lg bg-red-950/80 hover:bg-red-900 text-red-400 border border-red-900/60 disabled:opacity-50"
              title="Clear Leads"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Lead Table */}
        <div className="overflow-x-auto border border-slate-800 rounded-xl max-h-96">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-950 text-slate-400 uppercase font-bold border-b border-slate-800">
              <tr>
                <th className="p-3">Date</th>
                <th className="p-3">Name</th>
                <th className="p-3">Phone</th>
                <th className="p-3">Interest / Slot</th>
                <th className="p-3">Source</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80 bg-slate-900">
              {leads.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-slate-500 italic">
                    No leads captured on this browser yet. Submit a test inquiry or site visit!
                  </td>
                </tr>
              ) : (
                leads.map((l) => (
                  <tr key={l.id} className="hover:bg-slate-850 transition-colors">
                    <td className="p-3 text-slate-400 font-mono text-[11px]">
                      {new Date(l.timestamp).toLocaleDateString('en-IN')}
                    </td>
                    <td className="p-3 font-bold text-white">{l.name}</td>
                    <td className="p-3 text-emerald-400 font-mono">
                      <a href={`tel:${l.phone}`} className="hover:underline">{l.phone}</a>
                    </td>
                    <td className="p-3 text-slate-300">
                      {l.propertyInterest}
                      {l.visitDate && (
                        <span className="block text-[10px] text-amber-400 font-semibold">
                          📅 {l.visitDate} ({l.visitTime})
                        </span>
                      )}
                    </td>
                    <td className="p-3">
                      <span className="px-2 py-0.5 rounded text-[10px] uppercase font-bold bg-slate-800 text-slate-300">
                        {l.source}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

      </div>
    </Modal>
  );
};
