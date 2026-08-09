export const MAIN_WHATSAPP_NUMBER = '919505903371';
export const DIRECT_PHONE_NUMBER = '+919505903371';
export const INQUIRY_PHONE_NUMBER = '9849754071';

export const buildWhatsAppUrl = (message: string, phone: string = MAIN_WHATSAPP_NUMBER): string => {
  const encodedText = encodeURIComponent(message);
  return `https://wa.me/${phone}?text=${encodedText}`;
};

export const getPropertyInquiryMessage = (propertyName: string, price: string): string => {
  return `Hello R. Ganesh Sir (Bright Properties),\n\nI am interested in your project *Green Orchid Farm Land* (${propertyName} - ${price}).\nPlease send me complete details, layout plan, and available plot numbers.`;
};

export const getSiteVisitMessage = (name: string, date: string, time: string, pickup: boolean, phone: string): string => {
  return `Hello R. Ganesh Sir (Bright Properties),\n\nI want to book a *Site Visit* for Green Orchid Farm Land!\n\n👤 *Name:* ${name}\n📱 *Phone:* ${phone}\n📅 *Preferred Date:* ${date}\n⏰ *Preferred Time:* ${time}\n🚗 *Need Free Pick & Drop:* ${pickup ? 'Yes, please' : 'No, coming by own vehicle'}\n\nPlease confirm my site visit booking.`;
};

export const getGeneralInquiryMessage = (name: string, phone: string, query: string): string => {
  return `Hello Bright Properties Team,\n\n👤 *Name:* ${name}\n📱 *Phone:* ${phone}\n💬 *Query:* ${query}\n\nPlease call me back regarding Green Orchid Farm Land.`;
};
