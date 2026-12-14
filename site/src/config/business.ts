export const business = {
  name: 'R K Dryers',
  legalName: 'R K Dryers',
  tagline: 'Preserving What You Love.',
  established: 2017,
  category: 'Professional Dry Cleaning',
  contactPerson: 'Tushar Singh',
  phoneDisplay: '+91 92597 28118',
  phoneE164: '+919259728118',
  whatsappNumber: '919259728118',
  address: {
    line1: 'Opposite Nau Devi Mandir',
    line2: 'GT Road, Naurangabad',
    locality: 'Aligarh',
    region: 'Uttar Pradesh',
    postalCode: '202001',
    country: 'IN',
    countryName: 'India',
  },
  hours: {
    label: 'Monday–Sunday, 9 AM–9 PM',
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    opens: '09:00',
    closes: '21:00',
  },
  payments: ['Cash', 'UPI'],
  turnaround: 'Typically 1–2 days, depending on workload and garment requirements.',
  // Set PUBLIC_SITE_URL at build time once the production domain is confirmed.
  siteUrl: (import.meta.env.PUBLIC_SITE_URL as string | undefined)?.replace(/\/$/, '') || '',
  messages: {
    quote:
      'Namaste R K Dryers, I would like to enquire about dry cleaning my garments. Could you please confirm the estimated charges and turnaround time?',
    pickup:
      'Namaste R K Dryers, I would like to request a garment pickup. Please confirm availability and applicable charges.',
  },
} as const;

export const fullAddress = `${business.address.line1}, ${business.address.line2}, ${business.address.locality}, ${business.address.region} ${business.address.postalCode}`;

export const links = {
  tel: `tel:${business.phoneE164}`,
  whatsapp: (message: string = business.messages.quote) =>
    `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(message)}`,
  maps: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${business.name}, ${fullAddress}, India`)}`,
};
