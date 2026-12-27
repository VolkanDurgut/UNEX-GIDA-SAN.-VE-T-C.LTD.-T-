export const contactCoordinates: [number, number] = [40.99747697135207, 27.49702517607595];

/** Tesisin haritadaki yeri (yol tarifi olmadan). */
export const contactMapHref =
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contactCoordinates.join(','))}`;

export const contactDirectionsHref =
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(contactCoordinates.join(','))}`;
