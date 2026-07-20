import axios from "axios";
import ALL_COUNTRIES from "./allCountries.json";

const api = axios.create({
  baseURL: "https://raw.githubusercontent.com/mledoze/countries/master/dist",
  timeout: 5000
});

// HTTP GET METHOD - All 250 World Countries
export const getCountryData = async () => {
  try {
    const res = await api.get("/countries.json");
    if (res.data && Array.isArray(res.data) && res.data.length > 0) {
      const normalized = res.data.map((c) => ({
        name: { common: c.name?.common || "", official: c.name?.official || "", nativeName: c.name?.nativeName || {} },
        cca3: c.cca3 || "",
        cca2: c.cca2 || "",
        capital: c.capital && c.capital.length > 0 ? c.capital : ["N/A"],
        region: c.region || "Unknown",
        subregion: c.subregion || "Unknown",
        population: c.population || 0,
        area: c.area || 0,
        landlocked: Boolean(c.landlocked),
        flags: { svg: c.cca2 ? `https://flagcdn.com/${c.cca2.toLowerCase()}.svg` : "https://flagcdn.com/un.svg", alt: `Flag of ${c.name?.common || "country"}` },
        latlng: c.latlng && c.latlng.length === 2 ? c.latlng : [0, 0],
        currencies: c.currencies || {},
        languages: c.languages || {},
        borders: c.borders || [],
        maps: { googleMaps: c.maps?.googleMaps || `https://maps.google.com/?q=${encodeURIComponent(c.name?.common || "")}` },
        coatOfArms: { svg: c.coatOfArms?.svg || "" }
      }));
      return { status: 200, data: normalized };
    }
  } catch (err) {
    console.warn("Remote CDN fetch failed, using built-in 250 countries dataset:", err.message);
  }

  // Guaranteed 250 countries dataset
  return { status: 200, data: ALL_COUNTRIES };
};

// HTTP GET METHOD for individual country
export const getCountryIndData = async (idOrName) => {
  if (!idOrName) {
    return { status: 200, data: [ALL_COUNTRIES[0]] };
  }

  const query = decodeURIComponent(idOrName).trim().toLowerCase();

  const matched = ALL_COUNTRIES.find(
    (c) =>
      c.cca3.toLowerCase() === query ||
      c.name.common.toLowerCase() === query ||
      c.name.official.toLowerCase() === query ||
      c.name.common.toLowerCase().includes(query)
  ) || ALL_COUNTRIES[0];

  return { status: 200, data: [matched] };
};
