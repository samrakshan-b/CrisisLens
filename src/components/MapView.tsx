import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { DisasterIncident, EmergencyResource } from '../types';

interface MapViewProps {
  incident: DisasterIncident;
  resources: EmergencyResource[];
  onSelectObject?: (objId: string) => void;
}

export const MapView: React.FC<MapViewProps> = ({ incident, resources, onSelectObject }) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (!mapInstanceRef.current) {
      const map = L.map(mapContainerRef.current, {
        center: incident.coordinates,
        zoom: 14,
        zoomControl: false,
      });

      // Add OpenStreetMap Carto / Standard tiles
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      }).addTo(map);

      // Add zoom control to top-right
      L.control.zoom({ position: 'topright' }).addTo(map);

      mapInstanceRef.current = map;
    } else {
      mapInstanceRef.current.setView(incident.coordinates, 14);
    }

    const map = mapInstanceRef.current;

    // Clear existing markers or layers (except tile layer)
    map.eachLayer((layer) => {
      if (!(layer instanceof L.TileLayer)) {
        map.removeLayer(layer);
      }
    });

    // Add Incident Center Marker
    const incidentIcon = L.divIcon({
      className: 'custom-incident-marker',
      html: `<div class="bg-red-600 text-white font-bold p-2 rounded-full shadow-lg border-2 border-white flex items-center justify-center animate-pulse" style="width: 32px; height: 32px;"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg></div>`,
      iconSize: [32, 32],
      iconAnchor: [16, 16],
    });

    L.marker(incident.coordinates, { icon: incidentIcon })
      .addTo(map)
      .bindPopup(`
        <div style="font-family: sans-serif; font-size: 12px; color: #18181b;">
          <strong>${incident.name}</strong><br/>
          <span>Type: ${incident.disasterType} | Severity: ${incident.severityScore}/10</span><br/>
          <span style="color: #dc2626; font-weight: bold;">Status: ${incident.accessibilityStatus}</span>
        </div>
      `);

    // Add Detected Objects Markers
    incident.detectedObjects.forEach((obj) => {
      const isBlocked = obj.damageLevel === 'Blocked' || obj.damageLevel === 'Destroyed' || obj.damageLevel === 'Severe';
      const colorClass = isBlocked ? 'bg-red-600' : 'bg-amber-500';

      const objIcon = L.divIcon({
        className: 'custom-obj-marker',
        html: `<div class="${colorClass} text-white font-mono text-[10px] px-1.5 py-0.5 rounded shadow border border-white flex items-center justify-center">${obj.class}</div>`,
        iconSize: [70, 24],
        iconAnchor: [35, 12],
      });

      const coords = obj.coordinates || incident.coordinates;
      const marker = L.marker(coords, { icon: objIcon }).addTo(map);
      marker.bindPopup(`
        <div style="font-family: sans-serif; font-size: 12px; color: #18181b;">
          <strong>${obj.class}</strong><br/>
          Damage: <span style="font-weight: bold; color: ${isBlocked ? '#dc2626' : '#d97706'}">${obj.damageLevel}</span><br/>
          Confidence: ${(obj.confidence * 100).toFixed(0)}%<br/>
          Verification: ${obj.verificationStatus || 'Unverified'}<br/>
          Lat/Lon: ${coords[0].toFixed(4)}, ${coords[1].toFixed(4)}
        </div>
      `);

      if (onSelectObject) {
        marker.on('click', () => onSelectObject(obj.id));
      }
    });

    // Add Emergency Resources Markers
    resources.forEach((res) => {
      const resIcon = L.divIcon({
        className: 'custom-res-marker',
        html: `<div class="bg-sky-600 text-white p-1.5 rounded-full shadow border border-white flex items-center justify-center"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9L18 10l-2-4H8L6 10l-2.5 1.1C2.7 11.3 2 12.1 2 13v3c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/></svg></div>`,
        iconSize: [28, 28],
        iconAnchor: [14, 14],
      });

      L.marker(res.location, { icon: resIcon })
        .addTo(map)
        .bindPopup(`
          <div style="font-family: sans-serif; font-size: 12px; color: #18181b;">
            <strong>${res.name}</strong><br/>
            Type: ${res.type} | Status: <span style="color: #0284c7; font-weight: bold;">${res.status}</span><br/>
            Sector: ${res.assignedSector || 'Unassigned'}
          </div>
        `);
    });

    // Add simulation route polyline
    const routePoints: [number, number][] = [
      resources[0].location,
      [13.0780, 80.2650],
      [13.0810, 80.2680],
      incident.coordinates,
    ];

    L.polyline(routePoints, {
      color: '#2563eb',
      weight: 4,
      opacity: 0.8,
      dashArray: '6, 6',
    }).addTo(map).bindPopup('Optimized Emergency Transit Route (Avoiding Blockages)');

  }, [incident, resources]);

  return (
    <div className="relative w-full h-full min-h-[500px] rounded-xl overflow-hidden border border-zinc-800 shadow-xl">
      <div ref={mapContainerRef} className="w-full h-full z-0" />
      <div className="absolute bottom-4 left-4 z-[400] bg-zinc-900/90 backdrop-blur border border-zinc-700 p-3 rounded-lg text-xs space-y-1.5 text-zinc-300 shadow-2xl">
        <div className="font-semibold text-zinc-100 mb-1 flex items-center space-x-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
          <span>OpenStreetMap Live Overlay</span>
        </div>
        <div className="flex items-center space-x-2">
          <span className="w-3 h-3 rounded-full bg-red-600 inline-block"></span>
          <span>Severe Damage / Bridge Blockage</span>
        </div>
        <div className="flex items-center space-x-2">
          <span className="w-3 h-3 rounded-full bg-amber-500 inline-block"></span>
          <span>Moderate / Trapped Structure</span>
        </div>
        <div className="flex items-center space-x-2">
          <span className="w-3 h-3 rounded-full bg-sky-600 inline-block"></span>
          <span>Emergency Resource Unit</span>
        </div>
        <div className="flex items-center space-x-2">
          <span className="w-4 h-1 bg-blue-600 inline-block"></span>
          <span>Optimized Rescue Route</span>
        </div>
      </div>
    </div>
  );
};
