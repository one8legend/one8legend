// Store-wide settings. Edit these values to update the site.
export const site = {
  name: 'One8 Legend',
  upiId: '9205659804@ptyes',
  upiPayeeName: 'One8 Legend',
  intro:
    'One8 Legend is a online store for selling original Shoes, Belt, Bag and Wallet manufactured in China imported and selling in India by Info Edge Tech Services.',
  company: 'Info Edge Tech Services',
  contact: {
    udyam: 'UDYAM-UP-28-0230437',
    address:
      'O-466, 4th Floor, Gaur City Center, Sector-4, Greater Noida West, Gautam Buddh Nagar, Uttar Pradesh - 210318',
    warehouseAddress:
      'Warehouse 1/A, Warehouse Express Logistics, Plot No.3, Warehouse No. 1-4, Haldoni Road, Ecotech-III, Greater Noida, Gautam Buddh Nagar, Uttar Pradesh - 201306',
    email: 'info@one8shoes.shop',
    customerCareEmail: 'customercare@one8shoes.shop',
    customerCare: '9599180549',
    customerCareWhatsapp: 'https://wa.me/919599180549',
  },
  social: {
    // Replace with your real profile links.
    instagram: 'https://www.instagram.com/',
    facebook: 'https://www.facebook.com/',
    whatsapp: 'https://wa.me/919205659804',
  },
}

export const formatINR = (amount: number) =>
  `₹${amount.toLocaleString('en-IN')}`

// Serve images through the Netlify Image CDN.
export const img = (src: string, w: number) =>
  `/.netlify/images?url=${encodeURIComponent(src)}&w=${w}&fm=webp&q=80`
