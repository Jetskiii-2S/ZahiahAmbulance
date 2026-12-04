'use client';

import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle, useMap, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import { BUSINESS_INFO, MAPBOX_ACCESS_TOKEN } from '@/lib/constants';

// Marker pin kustom SVG murni (tidak bergantung CDN eksternal unpkg yang rentan gagal load)
const pinPusatHtml = `
  <div style="position: relative; width: 32px; height: 42px; transform: translate(-16px, -42px);">
    <svg width="32" height="42" viewBox="0 0 32 42" fill="none" xmlns="http://www.w3.org/2000/svg" style="filter: drop-shadow(0px 3px 5px rgba(0,0,0,0.3));">
      <path d="M16 0C7.16344 0 0 7.16344 0 16C0 27.5 16 42 16 42C16 42 32 27.5 32 16C32 7.16344 24.8366 0 16 0Z" fill="#DC2626"/>
      <circle cx="16" cy="16" r="7" fill="#FFFFFF"/>
      <path d="M14 11H18V14H21V18H18V21H14V18H11V14H14V11Z" fill="#DC2626"/>
    </svg>
  </div>
`;

const pinJemputHtml = `
  <div style="position: relative; width: 30px; height: 40px; transform: translate(-15px, -40px);">
    <svg width="30" height="40" viewBox="0 0 30 40" fill="none" xmlns="http://www.w3.org/2000/svg" style="filter: drop-shadow(0px 3px 4px rgba(0,0,0,0.3));">
      <path d="M15 0C6.71573 0 0 6.71573 0 15C0 26 15 40 15 40C15 40 30 26 30 15C30 6.71573 23.2843 0 15 0Z" fill="#2563EB"/>
      <circle cx="15" cy="15" r="6" fill="#FFFFFF"/>
    </svg>
  </div>
`;

const iconPusat = L.divIcon({
  className: 'custom-pin-pusat',
  html: pinPusatHtml,
  iconSize: [32, 42],
  iconAnchor: [16, 42],
  popupAnchor: [0, -42],
});

const iconJemput = L.divIcon({
  className: 'custom-pin-jemput',
  html: pinJemputHtml,
  iconSize: [30, 40],
  iconAnchor: [15, 40],
  popupAnchor: [0, -40],
});

interface MapClientProps {
  center?: [number, number];
  zoom?: number;
  interactive?: boolean;
  onLocationSelect?: (lat: number, lng: number) => void;
  selectedPos?: [number, number] | null;
  className?: string;
}

// Handler untuk merespons klik di peta
function LocationPicker({
  onSelect,
}: {
  onSelect?: (lat: number, lng: number) => void;
}) {
  useMapEvents({
    click(e) {
      if (onSelect) {
        onSelect(e.latlng.lat, e.latlng.lng);
      }
    },
  });
  return null;
}

// Auto-resizer krusial: Memastikan map tidak blank abu-abu saat container di-render/resize
function MapAutoResizer({ centerPos }: { centerPos: [number, number] }) {
  const map = useMap();

  useEffect(() => {
    let active = true;
    const safeInvalidate = () => {
      if (!active) return;
      try {
        if (map.getContainer()) {
          map.invalidateSize();
        }
      } catch {}
    };

    try {
      if (map.getContainer()) {
        map.invalidateSize();
        map.setView(centerPos);
      }
    } catch {}

    const t1 = setTimeout(safeInvalidate, 150);
    const t2 = setTimeout(safeInvalidate, 500);
    const t3 = setTimeout(safeInvalidate, 1200);

    return () => {
      active = false;
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [map, centerPos]);

  return null;
}

export default function MapClient({
  center = [BUSINESS_INFO.baseLocation.coordinates.lat, BUSINESS_INFO.baseLocation.coordinates.lng],
  zoom = 12,
  interactive = true,
  onLocationSelect,
  selectedPos,
  className = 'h-[360px] w-full rounded-lg overflow-hidden border border-neutral-300',
}: MapClientProps) {
  // Memastikan MapContainer selalu mendapat DOM baru saat React 19 <Activity> / cacheComponents me-remount route
  const [mapKey, setMapKey] = useState(0);

  useEffect(() => {
    return () => {
      setMapKey((prev) => prev + 1);
    };
  }, []);

  const pusatOperasionalPos: [number, number] = [
    BUSINESS_INFO.baseLocation.coordinates.lat,
    BUSINESS_INFO.baseLocation.coordinates.lng,
  ];

  const effectiveCenter = selectedPos || center;

  return (
    <div className={`relative z-0 ${className}`} style={{ minHeight: '320px' }}>
      <MapContainer
        key={mapKey}
        center={effectiveCenter}
        zoom={zoom}
        scrollWheelZoom={false}
        className="h-full w-full"
        style={{ minHeight: '320px', height: '100%', width: '100%' }}
      >
        {/* Mapbox Streets HD Tiles (@2x retina) */}
        <TileLayer
          attribution='&copy; <a href="https://www.mapbox.com/about/maps/">Mapbox</a> &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url={`https://api.mapbox.com/styles/v1/mapbox/streets-v12/tiles/512/{z}/{x}/{y}@2x?access_token=${MAPBOX_ACCESS_TOKEN}`}
          tileSize={512}
          zoomOffset={-1}
          maxZoom={19}
        />

        <MapAutoResizer centerPos={effectiveCenter} />

        {/* Lingkar radius estimasi area layanan Jabodetabek */}
        <Circle
          center={pusatOperasionalPos}
          radius={22000}
          pathOptions={{
            color: '#dc2626',
            fillColor: '#fee2e2',
            fillOpacity: 0.15,
            weight: 2,
            dashArray: '4, 6',
          }}
        />

        {/* Marker Pusat Operasional Ambulans */}
        <Marker position={pusatOperasionalPos} icon={iconPusat}>
          <Popup>
            <div className="text-xs font-sans">
              <strong className="block font-bold text-red-700">{BUSINESS_INFO.name}</strong>
              <p className="mt-0.5 text-neutral-700">Pusat Operasional 24 Jam Jabodetabek</p>
            </div>
          </Popup>
        </Marker>

        {/* Marker Titik Pilihan Pengguna (jika ada) */}
        {selectedPos && (
          <Marker position={selectedPos} icon={iconJemput}>
            <Popup>
              <div className="text-xs font-sans">
                <strong className="block text-blue-700 font-bold">Titik Jemput Anda</strong>
                <span className="font-mono text-neutral-600">
                  {selectedPos[0].toFixed(5)}, {selectedPos[1].toFixed(5)}
                </span>
              </div>
            </Popup>
          </Marker>
        )}

        {interactive && <LocationPicker onSelect={onLocationSelect} />}
      </MapContainer>
    </div>
  );
}
