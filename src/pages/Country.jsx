import { useEffect, useState } from "react";
import { getCountryData } from "../api/postApi";
import { Loader } from "../components/UI/Loader";
import { CountryCard } from "../components/Layout/CountryCard";
import { SearchFilter } from "../components/UI/SerachFilter";
import { CountryMap } from "../components/UI/CountryMap";
import { AnimatedPage } from "../components/UI/AnimatedPage";
import { NavLink } from "react-router-dom";

export const Country = () => {
  const [loading, setLoading] = useState(true);
  const [countries, setCountries] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [sortBy, setSortBy] = useState("name-asc");
  const [viewMode, setViewMode] = useState("grid");
  const [landlockedOnly, setLandlockedOnly] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        setLoading(true);
        const res = await getCountryData();
        if (res.status === 200 && res.data) {
          setCountries(res.data);
        } else {
          setError("Failed to fetch country data.");
        }
      } catch (err) {
        console.error("API error:", err);
        setError(err.message || "Failed to load countries.");
      } finally {
        setLoading(false);
      }
    };
    fetchCountries();
  }, []);

  if (loading) return <Loader />;

  if (error) {
    return (
      <div className="container text-center py-20" style={{ minHeight: "50vh", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", gap: "2rem" }}>
        <h2 style={{ fontSize: "2.8rem", color: "var(--primary-color)" }}>Failed to Load Countries</h2>
        <p style={{ fontSize: "1.8rem", color: "var(--text-muted)", maxWidth: "500px", margin: "0 auto" }}>
          {error}. Please check your internet connection or try again later.
        </p>
        <button onClick={() => window.location.reload()} style={{ padding: "1rem 3rem", fontSize: "1.6rem" }}>
          Retry Request
        </button>
      </div>
    );
  }

  // 1. Search Filter
  const searchCountry = (country) => {
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    const commonName = country?.name?.common?.toLowerCase() || "";
    const capitalName = country?.capital && country.capital.length > 0 ? country.capital[0].toLowerCase() : "";
    return commonName.includes(q) || capitalName.includes(q);
  };

  // 2. Region Filter
  const filterRegion = (country) => {
    if (filter === "all") return true;
    return country?.region === filter;
  };

  // 3. Landlocked Filter
  const filterLandlocked = (country) => {
    if (!landlockedOnly) return true;
    return country?.landlocked === true;
  };

  // Filter & Sort Pipeline
  const filteredList = Array.isArray(countries)
    ? countries.filter((c) => searchCountry(c) && filterRegion(c) && filterLandlocked(c))
    : [];

  const sortedCountries = [...filteredList].sort((a, b) => {
    if (sortBy === "name-asc") {
      return a.name.common.localeCompare(b.name.common);
    }
    if (sortBy === "name-desc") {
      return b.name.common.localeCompare(a.name.common);
    }
    if (sortBy === "pop-desc") {
      return (b.population || 0) - (a.population || 0);
    }
    if (sortBy === "pop-asc") {
      return (a.population || 0) - (b.population || 0);
    }
    if (sortBy === "area-desc") {
      return (b.area || 0) - (a.area || 0);
    }
    return 0;
  });

  return (
    <AnimatedPage>
      <section className="country-section py-8">
        <div className="container">
          
          {/* Header Banner */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
            <div>
              <h1 className="text-3xl font-extrabold text-slate-800 dark:text-white">
                Global Countries Directory ({sortedCountries.length})
              </h1>
              <p className="text-xs text-gray-400 mt-1">
                Filter by continent, sort demographics, or explore on the interactive map.
              </p>
            </div>

            <NavLink to="/compare" className="bg-amber-500 hover:bg-amber-400 text-slate-900 text-xs font-black px-4 py-2.5 rounded-xl transition-colors shadow">
              ⚖️ Open Country Comparator &rarr;
            </NavLink>
          </div>

          {/* Search, Filter & View Controls */}
          <SearchFilter
            search={search}
            setSearch={setSearch}
            filter={filter}
            setFilter={setFilter}
            sortBy={sortBy}
            setSortBy={setSortBy}
            viewMode={viewMode}
            setViewMode={setViewMode}
            landlockedOnly={landlockedOnly}
            setLandlockedOnly={setLandlockedOnly}
          />

          {/* Render View Mode (Grid vs Map) */}
          {viewMode === "map" ? (
            <CountryMap countries={sortedCountries} />
          ) : (
            <ul className="grid grid-four-cols">
              {sortedCountries.map((curCountry) => {
                return <CountryCard country={curCountry} key={curCountry.cca3 || curCountry.name.common} />;
              })}
            </ul>
          )}

          {sortedCountries.length === 0 && (
            <div className="text-center py-16 text-gray-400">
              <p className="text-xl font-bold">No countries match your search filters.</p>
              <button 
                onClick={() => { setSearch(""); setFilter("all"); setLandlockedOnly(false); }}
                className="mt-4 bg-primary text-white text-xs font-bold px-4 py-2 rounded"
              >
                Reset Search Filters
              </button>
            </div>
          )}

        </div>
      </section>
    </AnimatedPage>
  );
};