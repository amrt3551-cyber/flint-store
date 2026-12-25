/**
 * FLINT storefront config.
 * Rename the whole store from here: brand, contact, shipping, policies.
 */
export const config = {
  brand: 'FLINT',
  brandMark: 'FLINT',
  tagline: 'Heavyweight streetwear, cut in Cairo.',
  legalName: 'FLINT Apparel',
  currency: 'EGP',
  /** Orders go to this WhatsApp number, in international format, digits only. */
  whatsapp: '201000000000',
  whatsappDisplay: '+20 100 000 0000',
  email: 'hello@flint.store',
  city: 'Cairo, Egypt',
  address: '12 El Serag Mall, Nasr City, Cairo',
  hours: 'Sat–Thu, 12:00–22:00',
  socials: {
    instagram: 'https://instagram.com/flint',
    tiktok: 'https://tiktok.com/@flint',
    facebook: 'https://facebook.com/flint',
  },
  shipping: {
    flatRate: 70,
    freeOver: 2500,
    codNote: 'Cash on delivery, paid to the courier.',
    deliveryWindow: '2–4 working days inside Cairo and Giza, 3–6 elsewhere in Egypt.',
  },
  announcement: ['Free shipping over 2,500 EGP', 'New drop: Harrington jackets', 'Order on WhatsApp'],
}

export const money = (n: number) =>
  new Intl.NumberFormat('en-EG', { maximumFractionDigits: 0 }).format(Math.round(n)) + ' ' + config.currency
