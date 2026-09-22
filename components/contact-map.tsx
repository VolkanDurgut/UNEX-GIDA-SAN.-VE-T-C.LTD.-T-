'use client';

import { MapContainer, TileLayer, Marker } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

/** İstiklal Mahallesi, Süleymanpaşa/Tekirdağ merkezi (OpenStreetMap
 *  Nominatim ile mahalle düzeyinde bulundu). Tam bina hassasiyetinde bir
 *  konum gerekirse gerçek Google Maps pin koordinatı paylaşıldığında tek
 *  satırlık bir değişiklikle güncellenebilir. */
const UNEX_COORDS: [number, number] = [41.006271, 27.521272];

/** Leaflet'in varsayılan mavi damla marker'ı yerine markaya uygun,
 *  laciver/gold bir "pin" — harici bir görsel dosyasına ihtiyaç duymadan
 *  saf CSS ile (bkz. globals.css .unex-map-pin*) çiziliyor. */
const unexIcon = L.divIcon({
  className: 'unex-map-pin',
  html: '<span class="unex-map-pin-pulse"></span><span class="unex-map-pin-dot"></span>',
  iconSize: [26, 26],
  iconAnchor: [13, 13],
});

export function ContactMap() {
  return (
    <MapContainer
      center={UNEX_COORDS}
      zoom={15}
      scrollWheelZoom={false}
      className="contact-map-canvas"
      attributionControl={true}
    >
      {/* OpenStreetMap'in kendi standart karo sunucusu kullanılıyor —
          küçük/orta trafikli siteler için tamamen ücretsiz ve anahtarsız
          (bkz. OSM Tile Usage Policy). Görsel farklılaşma (lacivert tonu)
          aşağıdaki CSS filtresiyle sağlanıyor (globals.css .leaflet-tile-pane). */}
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        subdomains="abc"
        maxZoom={19}
      />
      <Marker position={UNEX_COORDS} icon={unexIcon} />
    </MapContainer>
  );
}