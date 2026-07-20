import { useEffect, useState } from "react";
import { NavLink, useParams } from "react-router-dom";
import { getCountryIndData } from "../../api/postApi";
import { Loader } from "../UI/Loader";
import { AnimatedPage } from "../UI/AnimatedPage";

export const CountryDetails = () => {
  const params = useParams();

  const [loading, setLoading] = useState(true);
  const [country, setCountry] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCountryDetail = async () => {
      try {
        setLoading(true);
        setError(null);
        const countryId = decodeURIComponent(params.id);
        const res = await getCountryIndData(countryId);

        if (res.status === 200 && res.data && res.data.length > 0) {
          setCountry(res.data[0]);
        } else {
          setError("Country details could not be found.");
        }
      } catch (err) {
        console.error("Error fetching country detail:", err);
        setError(err.message || "Failed to load country details.");
      } finally {
        setLoading(false);
      }
    };
    fetchCountryDetail();
  }, [params.id]);

  if (loading) return <Loader />;

  if (error || !country) {
    return (
      <AnimatedPage>
        <div style={{ minHeight: "50vh", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", gap: "2rem", textAlign: "center", padding: "2rem" }}>
          <h2 style={{ fontSize: "2.8rem", color: "var(--primary-color)" }}>Country Details Not Found</h2>
          <p style={{ fontSize: "1.6rem", color: "var(--text-muted)", maxWidth: "500px" }}>
            {error || "Could not load data for this country."}
          </p>
          <NavLink to="/country">
            <button className="backBtn">&larr; Back to Countries</button>
          </NavLink>
        </div>
      </AnimatedPage>
    );
  }

  return (
    <AnimatedPage>
      <section className="card country-details-card container my-10">
        <div className="container-card bg-white-box">
          <div className="country-image grid grid-two-cols gap-8 items-center">
            
            {/* Flags & Coat of Arms Visuals */}
            <div className="flex flex-col gap-4 items-center">
              <img
                src={country.flags?.svg}
                alt={country.flags?.alt || `Flag of ${country.name?.common}`}
                className="flag max-h-72 object-contain rounded-lg shadow-md border border-gray-200 dark:border-slate-800"
              />
              {country.coatOfArms?.svg && (
                <div className="flex items-center gap-2 text-xs font-semibold text-gray-500 mt-2">
                  <span>Coat of Arms:</span>
                  <img src={country.coatOfArms.svg} alt="Coat of Arms" className="h-14 object-contain" />
                </div>
              )}
            </div>

            {/* Country Data Specifications */}
            <div className="country-content">
              <div className="flex items-center justify-between gap-4 mb-4">
                <h1 className="card-title text-3xl font-extrabold text-slate-800 dark:text-white">
                  {country.name?.official || country.name?.common}
                </h1>
                {country.cca3 && (
                  <span className="bg-primary text-white text-xs font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
                    {country.cca3}
                  </span>
                )}
              </div>

              <div className="infoContainer grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                <p>
                  <span className="card-description font-bold">Native Names:</span>{" "}
                  {country.name?.nativeName
                    ? Object.keys(country.name.nativeName)
                        .map((key) => country.name.nativeName[key].common)
                        .join(", ")
                    : "N/A"}
                </p>
                <p>
                  <span className="card-description font-bold">Population:</span>{" "}
                  {country.population ? country.population.toLocaleString() : "N/A"}
                </p>
                <p>
                  <span className="card-description font-bold">Region:</span>{" "}
                  {country.region || "N/A"}
                </p>
                <p>
                  <span className="card-description font-bold">Sub Region:</span>{" "}
                  {country.subregion || "N/A"}
                </p>
                <p>
                  <span className="card-description font-bold">Capital:</span>{" "}
                  {country.capital && country.capital.length > 0 ? country.capital.join(", ") : "N/A"}
                </p>
                <p>
                  <span className="card-description font-bold">Total Area:</span>{" "}
                  {country.area ? `${country.area.toLocaleString()} km²` : "N/A"}
                </p>
                <p>
                  <span className="card-description font-bold">Top Level Domain:</span>{" "}
                  {country.tld && country.tld.length > 0 ? country.tld.join(", ") : "N/A"}
                </p>
                <p>
                  <span className="card-description font-bold">Currencies:</span>{" "}
                  {country.currencies
                    ? Object.keys(country.currencies)
                        .map((curElem) => `${country.currencies[curElem].name} (${country.currencies[curElem].symbol || ''})`)
                        .join(", ")
                    : "N/A"}
                </p>
                <p className="sm:col-span-2">
                  <span className="card-description font-bold">Languages:</span>{" "}
                  {country.languages
                    ? Object.keys(country.languages)
                        .map((key) => country.languages[key])
                        .join(", ")
                    : "N/A"}
                </p>
                {country.landlocked !== undefined && (
                  <p>
                    <span className="card-description font-bold">Landlocked:</span>{" "}
                    {country.landlocked ? "Yes" : "No"}
                  </p>
                )}
                {country.maps?.googleMaps && (
                  <p>
                    <span className="card-description font-bold">Google Maps:</span>{" "}
                    <a href={country.maps.googleMaps} target="_blank" rel="noreferrer" className="text-blue-500 underline hover:text-amber-500">
                      View on Map &rarr;
                    </a>
                  </p>
                )}
              </div>

              {/* Neighboring Borders */}
              {country.borders && country.borders.length > 0 && (
                <div className="mt-6 pt-4 border-t border-gray-100 dark:border-slate-800">
                  <span className="card-description font-bold text-sm block mb-2">Border Countries:</span>
                  <div className="flex flex-wrap gap-2">
                    {country.borders.map((borderCode) => (
                      <NavLink
                        key={borderCode}
                        to={`/country/${borderCode}`}
                        className="bg-gray-100 dark:bg-slate-800 hover:bg-amber-500 hover:text-slate-900 transition-colors text-xs font-extrabold px-3 py-1 rounded shadow-sm"
                      >
                        {borderCode}
                      </NavLink>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="country-card-backBtn mt-8 flex justify-between items-center">
            <NavLink to="/country" className="backBtn">
              <button className="px-6 py-2.5 rounded font-bold">&larr; Back to Countries</button>
            </NavLink>
            <NavLink to="/compare" className="backBtn">
              <button className="px-6 py-2.5 rounded font-bold bg-amber-500 text-slate-900 border-none hover:bg-amber-400">
                Compare Country &rarr;
              </button>
            </NavLink>
          </div>
        </div>
      </section>
    </AnimatedPage>
  );
};