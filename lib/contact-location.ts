/** Tesisin yeri: Google'daki "Unex Gıda San. ve Tic. Ltd.Şti." işletme kaydının kendi noktası (30.12.2026).
 *  Google'ın yerleştirme (iframe) kodundaki sayılar haritanın ortasıdır, işletmenin yeri değildir; oradan alınmaz. */
export const contactCoordinates: [number, number] = [40.998444, 27.499437];

/** Google'daki işletme kaydı (yol tarifi olmadan). */
export const contactMapHref = 'https://www.google.com/maps?cid=3013645820815485026';

export const contactDirectionsHref =
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(contactCoordinates.join(','))}`;
