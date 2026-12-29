'use client';

import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { contactCoordinates } from '@/lib/contact-location';

/** Leaflet'in varsayılan mavi damla marker'ı yerine markaya uygun,
 *  laciver/gold bir "pin" — harici bir görsel dosyasına ihtiyaç duymadan
 *  saf CSS ile (bkz. globals.css .unex-map-pin*) çiziliyor. */
const unexIcon = L.divIcon({
  className: 'unex-map-pin',
  html: '<span class="unex-map-pin-pulse"></span><span class="unex-map-pin-dot"></span>',
  iconSize: [26, 26],
  iconAnchor: [13, 13],
});

const ZOOM = 15;

/** Tesise iniş: harita Türkiye'nin tamamıyla başlar, ekrana gelince Tekirdağ'daki tesise yaklaşır.
 *  Azaltılmış harekette ya da harita zaten ekrandaysa doğrudan tesiste açılır. */
function Landing() {
  const map = useMap();
  useEffect(() => {
    const node = map.getContainer();
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (node.getBoundingClientRect().top < innerHeight * 0.75) return;
    // Geniş ekranda sol tarafta adres kartı durur; Türkiye kartın sağında kalır.
    if (node.clientWidth < 1000) map.setView([39.2, 31.5], 5, { animate: false });
    else map.setView([39.2, 27.2], 6, { animate: false });
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      map.flyTo(contactCoordinates, ZOOM, { duration: 4.2, easeLinearity: 0.2 });
    }, { threshold: 0.45 });
    observer.observe(node);
    return () => observer.disconnect();
  }, [map]);
  return null;
}

export function ContactMap() {
  return (
    <MapContainer
      center={contactCoordinates}
      zoom={ZOOM}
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
      <Landing />
      <Marker position={contactCoordinates} icon={unexIcon} title="Unex Gıda" alt="Unex Gıda" />
    </MapContainer>
  );
}
