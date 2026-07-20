import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getCountryData } from "../api/postApi";
import { Loader } from "../components/UI/Loader";
import { AnimatedPage } from "../components/UI/AnimatedPage";
import { Card3D } from "../components/UI/Card3D";

export const Compare = () => {
  const [loading, setLoading] = useState(true);
  const [allCountries, setAllCountries] = useState([]);
  const [selectedCodes, setSelectedCodes] = useState(["IND", "USA"]);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        setLoading(true);
        const res = await getCountryData();
        if (res.status === 200 && res.data) {
          const sorted = [...res.data].sort((a, b) => a.name.common.localeCompare(b.name.common));
          setAllCountries(sorted);
        }
      } catch (err) {
        console.error("Failed to load comparison countries:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  const selectedCountries = allCountries.filter((c) => selectedCodes.includes(c.cca3));

  const handleSelectCountry = (code, index) => {
    if (!code) return;
    setSelectedCodes((prev) => {
      const copy = [...prev];
      copy[index] = code;
      return copy;
    });
  };

  const handleAddSlot = () => {
    if (selectedCodes.length < 3) {
      const available = allCountries.find((c) => !selectedCodes.includes(c.cca3));
      if (available) {
        setSelectedCodes((prev) => [...prev, available.cca3]);
      }
    }
  };

  const handleRemoveSlot = (index) => {
    if (selectedCodes.length > 1) {
      setSelectedCodes((prev) => prev.filter((_, i) => i !== index));
    }
  };

  if (loading) return <Loader />;

  return (
    <AnimatedPage>
      <div className="compare-page-container container py-8">
        
        {/* Navigation Link */}
        <div style={{ marginBottom: "2rem" }}>
          <Link to="/country" className="backBtn inline-flex items-center gap-2 text-sm font-bold">
            &larr; Back to Countries
          </Link>
        </div>

        {/* Section Header */}
        <div className="compare-header-box text-center">
          <span className="badge-tag">
            ⚖️ Country Metrics Comparator
          </span>
          <h1 className="heading-xl text-3xl font-black my-2">
            Compare World Countries
          </h1>
          <p className="paragraph text-muted" style={{ fontSize: "1.4rem", maxWidth: "600px", margin: "0 auto 3rem auto" }}>
            Select 2 or 3 countries to evaluate demographic, geographic, and regional metrics side-by-side.
          </p>
        </div>

        {/* Selectors Row */}
        <div className="compare-selectors-row grid grid-three-cols gap-4 mb-8">
          {selectedCodes.map((code, idx) => (
            <div key={idx} className="bg-white-box p-4 rounded-xl flex flex-col gap-2">
              <div className="flex justify-between items-center text-xs font-bold text-muted">
                <span>Slot #{idx + 1}</span>
                {selectedCodes.length > 1 && (
                  <button 
                    onClick={() => handleRemoveSlot(idx)} 
                    style={{ background: "none", border: "none", color: "#ef4444", fontSize: "1.4rem", cursor: "pointer", padding: "0 4px" }}
                    title="Remove country slot"
                  >
                    ✕
                  </button>
                )}
              </div>
              <select
                value={code}
                onChange={(e) => handleSelectCountry(e.target.value, idx)}
                className="select-section w-full"
                style={{ fontSize: "1.4rem", padding: "1rem", borderRadius: "8px" }}
              >
                {allCountries.map((c) => (
                  <option key={c.cca3} value={c.cca3}>
                    {c.name.common} ({c.cca3})
                  </option>
                ))}
              </select>
            </div>
          ))}

          {selectedCodes.length < 3 && (
            <button
              onClick={handleAddSlot}
              className="bg-white-box p-4 rounded-xl border-dashed flex items-center justify-center text-sm font-bold cursor-pointer"
              style={{ borderStyle: "dashed", borderWidth: "2px", minHeight: "80px", color: "var(--primary-color)" }}
            >
              + Add Country to Compare
            </button>
          )}
        </div>

        {/* Side-by-Side Comparison Cards */}
        <div className="compare-cards-grid grid grid-three-cols gap-6">
          {selectedCountries.map((country) => {
            const density = country.area && country.population ? Math.round(country.population / country.area) : null;

            return (
              <Card3D key={country.cca3} className="h-full">
                <div className="container-card bg-white-box p-6 rounded-2xl h-full flex flex-col justify-between shadow-xl">
                  
                  <div>
                    {/* Flag & Code */}
                    <div style={{ position: "relative", marginBottom: "1.5rem" }}>
                      <img
                        src={country.flags.svg}
                        alt={country.name.common}
                        style={{ width: "100%", height: "180px", objectFit: "cover", borderRadius: "12px" }}
                      />
                      <span className="badge-tag" style={{ position: "absolute", top: "10px", right: "10px", margin: 0, fontSize: "1.1rem" }}>
                        {country.cca3}
                      </span>
                    </div>

                    <h2 className="card-title text-2xl font-black mb-1">
                      {country.name.common}
                    </h2>
                    <p style={{ fontSize: "1.2rem", color: "var(--text-muted)", marginBottom: "2rem", fontStyle: "italic" }}>
                      {country.name.official}
                    </p>

                    {/* Specifications List */}
                    <div className="infoContainer flex flex-col gap-3" style={{ fontSize: "1.3rem" }}>
                      <div className="flex justify-between border-b pb-2">
                        <span className="card-description">Capital:</span>
                        <span className="font-bold">{country.capital ? country.capital[0] : "N/A"}</span>
                      </div>

                      <div className="flex justify-between border-b pb-2">
                        <span className="card-description">Population:</span>
                        <span className="font-bold" style={{ color: "var(--primary-color)" }}>
                          {country.population ? country.population.toLocaleString() : "N/A"}
                        </span>
                      </div>

                      <div className="flex justify-between border-b pb-2">
                        <span className="card-description">Land Area:</span>
                        <span className="font-bold">{country.area ? `${country.area.toLocaleString()} km²` : "N/A"}</span>
                      </div>

                      <div className="flex justify-between border-b pb-2">
                        <span className="card-description">Density:</span>
                        <span className="font-bold">{density ? `${density} / km²` : "N/A"}</span>
                      </div>

                      <div className="flex justify-between border-b pb-2">
                        <span className="card-description">Region:</span>
                        <span className="font-bold">{country.region} ({country.subregion || "N/A"})</span>
                      </div>

                      <div className="flex justify-between border-b pb-2">
                        <span className="card-description">Landlocked:</span>
                        <span className="font-bold">{country.landlocked ? "Yes" : "No"}</span>
                      </div>
                    </div>
                  </div>

                  {/* Read More Button */}
                  <div style={{ marginTop: "2rem", paddingTop: "1.5rem", borderTop: "1px solid var(--border-color)" }}>
                    <Link to={`/country/${country.cca3}`} style={{ display: "block", width: "100%" }}>
                      <button style={{ width: "100%", justifyContent: "center" }}>
                        View Full Details &rarr;
                      </button>
                    </Link>
                  </div>

                </div>
              </Card3D>
            );
          })}
        </div>

      </div>
    </AnimatedPage>
  );
};
