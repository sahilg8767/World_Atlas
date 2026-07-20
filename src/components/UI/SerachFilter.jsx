import React from "react";
import { FaTh, FaGlobe } from "react-icons/fa";

export const SearchFilter = ({
  search,
  setSearch,
  filter,
  setFilter,
  sortBy,
  setSortBy,
  viewMode,
  setViewMode,
  landlockedOnly,
  setLandlockedOnly
}) => {
  return (
    <section className="section-searchFilter container" style={{ gap: "1.5rem", flexWrap: "wrap" }}>
      {/* Search Input Box */}
      <div style={{ flex: "1 1 240px" }}>
        <input
          type="text"
          placeholder="Search by country name, capital..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ width: "100%", padding: "1.2rem 1.6rem", fontSize: "1.4rem" }}
        />
      </div>

      {/* Region Filter */}
      <div style={{ flex: "1 1 180px" }}>
        <select
          className="select-section"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          style={{ width: "100%", padding: "1.2rem", fontSize: "1.4rem" }}
        >
          <option value="all">🌐 All Regions</option>
          <option value="Africa">🌍 Africa</option>
          <option value="Americas">🌎 Americas</option>
          <option value="Asia">🌏 Asia</option>
          <option value="Europe">🇪🇺 Europe</option>
          <option value="Oceania">🏝️ Oceania</option>
        </select>
      </div>

      {/* Sort By Dropdown */}
      <div style={{ flex: "1 1 220px" }}>
        <select
          className="select-section"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          style={{ width: "100%", padding: "1.2rem", fontSize: "1.4rem" }}
        >
          <option value="name-asc">Sort: Name (A &rarr; Z)</option>
          <option value="name-desc">Sort: Name (Z &rarr; A)</option>
          <option value="pop-desc">Sort: Population (High &rarr; Low)</option>
          <option value="pop-asc">Sort: Population (Low &rarr; High)</option>
          <option value="area-desc">Sort: Land Area (Largest &rarr; Smallest)</option>
        </select>
      </div>

      {/* Landlocked checkbox & View Controls */}
      <div style={{ display: "flex", itemsCenter: "center", gap: "1.5rem", flexWrap: "wrap" }}>
        <label style={{ display: "flex", alignItems: "center", gap: "0.6rem", fontSize: "1.4rem", cursor: "pointer", fontWeight: "bold" }}>
          <input
            type="checkbox"
            checked={landlockedOnly}
            onChange={(e) => setLandlockedOnly(e.target.checked)}
            style={{ width: "1.6rem", height: "1.6rem", cursor: "pointer" }}
          />
          <span>Landlocked</span>
        </label>

        <div style={{ display: "flex", gap: "0.5rem", background: "var(--card-bg)", padding: "0.4rem", borderRadius: "1.2rem", border: "1px solid var(--border-color)" }}>
          <button
            onClick={() => setViewMode("grid")}
            style={{
              padding: "0.8rem 1.4rem",
              fontSize: "1.3rem",
              borderRadius: "0.8rem",
              background: viewMode === "grid" ? "var(--primary-color)" : "transparent",
              color: "#fff",
              border: "none",
              cursor: "pointer"
            }}
            title="Grid View"
          >
            <FaTh /> Grid
          </button>
          <button
            onClick={() => setViewMode("map")}
            style={{
              padding: "0.8rem 1.4rem",
              fontSize: "1.3rem",
              borderRadius: "0.8rem",
              background: viewMode === "map" ? "var(--primary-color)" : "transparent",
              color: "#fff",
              border: "none",
              cursor: "pointer"
            }}
            title="Interactive Map View"
          >
            <FaGlobe /> Map
          </button>
        </div>
      </div>
    </section>
  );
};
