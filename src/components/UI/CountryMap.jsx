import React, { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Fix default Leaflet marker assets
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

export const CountryMap = ({ countries }) => {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersLayerRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Initialize Map if not already created
    if (!mapInstanceRef.current) {
      const map = L.map(mapContainerRef.current, {
        center: [20, 0],
        zoom: 2,
        minZoom: 2,
        maxZoom: 10,
        scrollWheelZoom: true,
      });

      // Basemap tile layer
      L.tileLayer("https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png", {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/">CARTO</a>',
        subdomains: "abcd",
        maxZoom: 19,
      }).addTo(map);

      mapInstanceRef.current = map;
      markersLayerRef.current = L.layerGroup().addTo(map);

      // Force dimension recalculation for Leaflet container
      setTimeout(() => {
        map.invalidateSize();
      }, 200);
    }

    const map = mapInstanceRef.current;
    const markersGroup = markersLayerRef.current;

    // Invalidate size on each update
    map.invalidateSize();

    // Clear existing markers
    markersGroup.clearLayers();

    // Add Markers for countries with valid coordinates
    countries.forEach((country) => {
      if (country.latlng && country.latlng.length === 2) {
        const [lat, lng] = country.latlng;
        const countryId = country.cca3 || encodeURIComponent(country.name.common);

        // Custom circle marker
        const marker = L.circleMarker([lat, lng], {
          radius: 8,
          fillColor: "var(--primary-color)",
          color: "#ffffff",
          weight: 2,
          opacity: 1,
          fillOpacity: 0.85,
        });

        // Popup HTML
        const popupContent = document.createElement("div");
        popupContent.style.cssText = "padding: 4px; font-family: var(--font-family); color: #0f172a;";
        popupContent.innerHTML = `
          <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 6px;">
            <img src="${country.flags.svg}" alt="${country.name.common}" style="width: 28px; height: 18px; object-fit: cover; border-radius: 3px; border: 1px solid #ccc;" />
            <strong style="font-size: 14px; color: #0f172a;">${country.name.common}</strong>
          </div>
          <p style="margin: 2px 0; font-size: 12px;"><strong>Capital:</strong> ${country.capital ? country.capital[0] : "N/A"}</p>
          <p style="margin: 2px 0; font-size: 12px;"><strong>Population:</strong> ${country.population ? country.population.toLocaleString() : "N/A"}</p>
          <p style="margin: 2px 0; font-size: 12px;"><strong>Region:</strong> ${country.region || "N/A"}</p>
          <button id="map-btn-${countryId}" style="margin-top: 8px; width: 100%; background: #25b09b; color: white; border: none; padding: 6px 10px; border-radius: 4px; font-weight: bold; cursor: pointer; font-size: 12px;">
            View Details &rarr;
          </button>
        `;

        popupContent.querySelector(`#map-btn-${countryId}`)?.addEventListener("click", () => {
          navigate(`/country/${countryId}`);
        });

        marker.bindPopup(popupContent);
        markersGroup.addLayer(marker);
      }
    });

  }, [countries, navigate]);

  const handleRegionZoom = (lat, lng, zoom) => {
    if (mapInstanceRef.current) {
      mapInstanceRef.current.flyTo([lat, lng], zoom, { duration: 1.5 });
    }
  };

  return (
    <div style={{ width: "100%", margin: "2rem 0" }}>
      {/* Quick Zoom Buttons */}
      <div style={{ display: "flex", flexWrap: "wrap", itemsCenter: "center", gap: "0.8rem", justifyContent: "center", marginBottom: "1rem" }}>
        <span style={{ fontSize: "1.3rem", color: "var(--text-muted)", fontWeight: "bold" }}>Quick Zoom:</span>
        <button onClick={() => handleRegionZoom(20, 0, 2)} style={{ padding: "0.6rem 1.2rem", fontSize: "1.2rem", borderRadius: "0.8rem" }}>
          🌍 World
        </button>
        <button onClick={() => handleRegionZoom(34, 100, 3)} style={{ padding: "0.6rem 1.2rem", fontSize: "1.2rem", borderRadius: "0.8rem" }}>
          Asia
        </button>
        <button onClick={() => handleRegionZoom(54, 15, 4)} style={{ padding: "0.6rem 1.2rem", fontSize: "1.2rem", borderRadius: "0.8rem" }}>
          Europe
        </button>
        <button onClick={() => handleRegionZoom(10, -80, 3)} style={{ padding: "0.6rem 1.2rem", fontSize: "1.2rem", borderRadius: "0.8rem" }}>
          Americas
        </button>
        <button onClick={() => handleRegionZoom(2, 20, 3)} style={{ padding: "0.6rem 1.2rem", fontSize: "1.2rem", borderRadius: "0.8rem" }}>
          Africa
        </button>
        <button onClick={() => handleRegionZoom(-25, 135, 3)} style={{ padding: "0.6rem 1.2rem", fontSize: "1.2rem", borderRadius: "0.8rem" }}>
          Oceania
        </button>
      </div>

      {/* Map Container */}
      <div 
        ref={mapContainerRef} 
        className="leaflet-map-box"
      />
    </div>
  );
};
