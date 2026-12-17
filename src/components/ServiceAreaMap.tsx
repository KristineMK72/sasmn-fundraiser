"use client";

import { useEffect, useRef } from "react";

const PROGRAMS = [
  {
    name: "Sexual Assault Services (SASMN)",
    lat: 46.358,
    lng: -94.201,
    color: "#a855f7",
    isPrimary: true,
    area: "Crow Wing County & Brainerd Lakes",
    note: "Your local specialized program — 24/7 crisis support, SANE accompaniment, advocacy",
    url: "https://www.sasmn.org",
  },
  {
    name: "Central MN Sexual Assault Center",
    lat: 45.557,
    lng: -94.163,
    color: "#60a5fa",
    isPrimary: false,
    area: "Stearns, Benton, Sherburne, Wright",
    note: "St. Cloud-based specialized sexual assault program",
    url: "https://www.cmsac.org",
  },
  {
    name: "Sexual Violence Center",
    lat: 44.962,
    lng: -93.245,
    color: "#34d399",
    isPrimary: false,
    area: "Hennepin, Carver, Scott",
    note: "Minneapolis specialized sexual violence services",
    url: "https://www.sexualviolencecenter.org",
  },
  {
    name: "PAVSA",
    lat: 46.787,
    lng: -92.100,
    color: "#fbbf24",
    isPrimary: false,
    area: "Duluth / southern St. Louis County",
    note: "Program for Aid to Victims of Sexual Assault",
    url: "https://www.pavsa.org",
  },
  {
    name: "SOS Sexual Violence Services",
    lat: 44.954,
    lng: -93.090,
    color: "#f472b6",
    isPrimary: false,
    area: "Ramsey County",
    note: "St. Paul specialized sexual violence services",
    url: "https://www.ramseycounty.us/residents/health-medical/clinics-services/sos-sexual-violence-services",
  },
];

export default function ServiceAreaMap() {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<any>(null);

  useEffect(() => {
    if (!mapRef.current || mapInstance.current) return;

    // Load Leaflet CSS
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
    document.head.appendChild(link);

    // Load Leaflet JS
    const script = document.createElement("script");
    script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
    script.onload = () => {
      const L = (window as any).L;
      if (!L || !mapRef.current) return;

      const map = L.map(mapRef.current, {
        center: [46.0, -94.0],
        zoom: 6.5,
        scrollWheelZoom: false,
      });

      L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
        subdomains: "abcd",
        maxZoom: 19,
      }).addTo(map);

      // Highlight approximate SASMN / Crow Wing area with a circle
      L.circle([46.36, -94.20], {
        color: "#a855f7",
        fillColor: "#a855f7",
        fillOpacity: 0.18,
        radius: 28000, // ~28 km radius covering Crow Wing + nearby lakes area
        weight: 2,
      }).addTo(map).bindPopup(
        `<strong style="color:#a855f7">SASMN Primary Service Area</strong><br/>Crow Wing County & Brainerd Lakes communities`
      );

      PROGRAMS.forEach((p) => {
        const icon = L.divIcon({
          className: "",
          html: `<div style="
            width: ${p.isPrimary ? 22 : 14}px;
            height: ${p.isPrimary ? 22 : 14}px;
            background: ${p.color};
            border: 2px solid white;
            border-radius: 50%;
            box-shadow: 0 0 0 3px ${p.color}55, 0 2px 6px rgba(0,0,0,0.4);
          "></div>`,
          iconSize: [p.isPrimary ? 22 : 14, p.isPrimary ? 22 : 14],
          iconAnchor: [p.isPrimary ? 11 : 7, p.isPrimary ? 11 : 7],
        });

        const marker = L.marker([p.lat, p.lng], { icon }).addTo(map);

        marker.bindPopup(`
          <div style="min-width:200px;font-family:system-ui,sans-serif">
            <strong style="color:${p.color};font-size:14px">${p.name}</strong><br/>
            <span style="font-size:12px;color:#555">${p.area}</span><br/>
            <p style="margin:6px 0 8px;font-size:13px;line-height:1.4">${p.note}</p>
            <a href="${p.url}" target="_blank" rel="noopener" style="font-size:12px;color:#7c3aed">Visit website →</a>
          </div>
        `);

        if (p.isPrimary) {
          marker.openPopup();
        }
      });

      mapInstance.current = map;
    };

    document.head.appendChild(script);

    return () => {
      if (mapInstance.current) {
        mapInstance.current.remove();
        mapInstance.current = null;
      }
    };
  }, []);

  return (
    <div style={{ borderRadius: 16, overflow: "hidden", border: "1px solid rgba(255,255,255,0.1)", background: "rgba(0,0,0,0.25)" }}>
      <div
        ref={mapRef}
        style={{ width: "100%", height: 380, background: "#0f0a1f" }}
      />
      <div style={{ padding: "14px 16px", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
        <p style={{ margin: "0 0 10px", fontSize: 13, fontWeight: 600, color: "#e9d5ff" }}>
          Specialized sexual assault programs across Minnesota
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center" }}>
          {PROGRAMS.map((p) => (
            <div key={p.name} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "rgba(233,213,255,0.8)" }}>
              <span
                style={{
                  width: p.isPrimary ? 12 : 9,
                  height: p.isPrimary ? 12 : 9,
                  borderRadius: "50%",
                  background: p.color,
                  display: "inline-block",
                  boxShadow: p.isPrimary ? `0 0 0 2px ${p.color}55` : "none",
                }}
              />
              {p.isPrimary ? <strong style={{ color: "#e9d5ff" }}>{p.name}</strong> : p.name}
            </div>
          ))}
        </div>
        <p style={{ margin: "12px 0 0", fontSize: 12, color: "rgba(233, 213, 255, 0.5)" }}>
          Purple circle highlights SASMN’s primary service area (Crow Wing County & Brainerd Lakes). Click any marker for details.
        </p>
      </div>
    </div>
  );
}
