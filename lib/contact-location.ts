export const contactCoordinates: [number, number] = [40.99747697135207, 27.49702517607595];

export const contactDirectionsHref =
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(contactCoordinates.join(','))}`;
