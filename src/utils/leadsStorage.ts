import { Lead } from '../types';

const LEADS_STORAGE_KEY = 'own_your_farmhouse_leads_v1';

export const saveLead = (leadData: Omit<Lead, 'id' | 'timestamp'>): Lead => {
  const existingLeads = getStoredLeads();
  const newLead: Lead = {
    ...leadData,
    id: 'lead_' + Date.now() + '_' + Math.random().toString(36).substring(2, 6),
    timestamp: new Date().toISOString(),
  };

  const updatedLeads = [newLead, ...existingLeads];
  try {
    localStorage.setItem(LEADS_STORAGE_KEY, JSON.stringify(updatedLeads));
  } catch (e) {
    console.error('Error saving lead to localStorage', e);
  }
  return newLead;
};

export const getStoredLeads = (): Lead[] => {
  try {
    const raw = localStorage.getItem(LEADS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.error('Error reading leads from localStorage', e);
    return [];
  }
};

export const clearAllLeads = (): void => {
  try {
    localStorage.removeItem(LEADS_STORAGE_KEY);
  } catch (e) {
    console.error('Error clearing leads', e);
  }
};

export const exportLeadsToCSV = (): void => {
  const leads = getStoredLeads();
  if (leads.length === 0) {
    alert('No leads available to export yet!');
    return;
  }

  const headers = ['ID', 'Date', 'Name', 'Phone', 'Email', 'Interest', 'Visit Date', 'Visit Time', 'Source'];
  const rows = leads.map(l => [
    l.id,
    new Date(l.timestamp).toLocaleString('en-IN'),
    `"${l.name.replace(/"/g, '""')}"`,
    `"${l.phone}"`,
    `"${l.email || ''}"`,
    `"${(l.propertyInterest || '').replace(/"/g, '""')}"`,
    `"${l.visitDate || ''}"`,
    `"${l.visitTime || ''}"`,
    `"${l.source}"`
  ]);

  const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', `farmhouse_leads_${new Date().toISOString().slice(0, 10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
