export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(amount);
};

export const formatLakhs = (amount: number): string => {
  const lakhs = amount / 100000;
  return `₹${lakhs} Lakhs`;
};
