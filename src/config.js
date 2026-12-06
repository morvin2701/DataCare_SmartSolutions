// Company details used across the page. Edit here; nothing else needs to change.
export const SITE = {
  name: 'DataCare Smart Solutions',
  url: 'https://www.datacaresmartsolutions.com',
  email: 'datacaresmartsolutions@gmail.com',
  erpName: 'DataCare Softech',

  addressLines: [
    '1019, STC (Shivam Trade Center)',
    'Nr. Vakil Saheb Bridge, Bopal',
    'Ahmedabad, Gujarat 380058, India',
  ],
  address: {
    street: '1019, STC (Shivam Trade Center), Nr. Vakil Saheb Bridge, Bopal',
    city: 'Ahmedabad',
    region: 'Gujarat',
    postalCode: '380058',
    country: 'IN',
  },
  mapQuery: 'Shivam Trade Center, Bopal, Ahmedabad',

  // Fill these in to switch on the Call and WhatsApp buttons everywhere.
  // Use international format without spaces, for example '+919876543210'.
  phone: '',
  whatsapp: '',
  hours: '',

  // Optional: a form endpoint (Formspree, Web3Forms, your own API) that accepts
  // a JSON POST. While empty, the enquiry form opens the visitor's email app.
  formEndpoint: '',
}

export const hasPhone = Boolean(SITE.phone)
export const hasWhatsapp = Boolean(SITE.whatsapp)

export function whatsappLink(text = 'Hello, I would like to know more about your RFID solutions.') {
  return `https://wa.me/${SITE.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`
}
