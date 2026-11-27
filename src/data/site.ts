export interface ContactDetails {
  // WhatsApp en formato internacional sin "+", por ejemplo 51XXXXXXXXX.
  whatsapp: string | null;
  // Teléfono para mostrar; el enlace tel: se genera limpiando espacios y símbolos.
  phone: string | null;
  // Correos de contacto, en el orden en que se muestran.
  emails: string[];
}

// Datos que no se traducen: marca, contacto e imágenes.
export const site = {
  name: 'G&L CAR EXPRESS',
  quoteHref: '#contacto',
} as const;

export const contactDetails: ContactDetails = {
  whatsapp: '51922868685',
  phone: '+51 922868685',
  emails: ['reservas@gl-exprescar.com', 'contacto@gl-exprescar.com'],
};

// Imágenes de secciones dentro de public/.
export const siteImages: { arequipa: string | null; services: string; fleet: string } = {
  arequipa: '/images/mapaArequipa.webp',
  services: '/images/imgBusiness.jpeg',
  fleet: '/images/FlotaIA.webp',
};

// Fondo del hero principal. La imagen se muestra siempre; el video solo se carga en escritorio.
export const heroMedia = {
  video: '/videos/3-1uz6Wo_display.mp4',
  poster: '/images/heroRespaldo.webp',
} as const;
