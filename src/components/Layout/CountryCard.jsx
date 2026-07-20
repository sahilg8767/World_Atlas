import { NavLink } from "react-router-dom";
import { Card3D } from "../UI/Card3D";

export const CountryCard = ({ country }) => {
  const { flags, name, population, region, capital, cca3, area } = country;
  const countryId = cca3 || encodeURIComponent(name.common);

  return (
    <li className="country-card card">
      <Card3D className="h-full">
        <div className="container-card bg-white-box h-full flex flex-col justify-between">
          <div>
            <div className="relative overflow-hidden rounded-md mb-3 shadow-sm group">
              <img 
                src={flags.svg} 
                alt={flags.alt || `Flag of ${name.common}`} 
                className="w-full h-40 object-cover rounded-md transition-transform duration-300 group-hover:scale-105"
              />
              <span className="absolute top-2 right-2 bg-black/60 backdrop-blur-md text-white text-xs font-bold px-2 py-0.5 rounded">
                {cca3}
              </span>
            </div>

            <div className="countryInfo">
              <p className="card-title font-extrabold text-lg text-slate-800 dark:text-white line-clamp-1 mb-2">
                {name.common}
              </p>
              <p className="text-sm">
                <span className="card-description font-bold">Population:</span>{" "}
                {population ? population.toLocaleString() : "N/A"}
              </p>
              <p className="text-sm">
                <span className="card-description font-bold">Region:</span> {region || "N/A"}
              </p>
              <p className="text-sm">
                <span className="card-description font-bold">Capital:</span>{" "}
                {capital && capital.length > 0 ? capital[0] : "N/A"}
              </p>
              {area && (
                <p className="text-sm">
                  <span className="card-description font-bold">Area:</span>{" "}
                  {area.toLocaleString()} km²
                </p>
              )}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-gray-100 dark:border-slate-800">
            <NavLink to={`/country/${countryId}`} className="block w-full">
              <button className="w-full justify-center text-sm font-bold py-2.5 px-4 rounded-md">
                Read More &rarr;
              </button>
            </NavLink>
          </div>
        </div>
      </Card3D>
    </li>
  );
};