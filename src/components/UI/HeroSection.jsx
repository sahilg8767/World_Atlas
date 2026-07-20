import { FaLongArrowAltRight, FaBalanceScale, FaGlobeAmericas } from "react-icons/fa";
import { NavLink } from "react-router-dom";
import { Hero3DStack } from "./Hero3DStack";

export const HeroSection = () => {
  return (
    <main className="hero-section main py-12">
      <div className="container grid grid-two-cols gap-8 items-center">
        <div className="hero-content">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary font-bold text-xs px-3.5 py-1.5 rounded-full mb-4 border border-primary/20">
            <FaGlobeAmericas />
            <span>Interactive 3D Atlas & Demographics</span>
          </div>

          <h1 className="heading-xl text-4xl sm:text-5xl font-black text-slate-800 dark:text-white leading-tight mb-4">
            Explore the World, <span className="gradient-text">One Country</span> at a Time.
          </h1>

          <p className="paragraph text-base text-gray-600 dark:text-slate-300 leading-relaxed mb-6">
            Discover demographics, geographic metrics, currencies, and languages for 250+ nations. Use our interactive map, side-by-side comparator, and 3D card tilt views.
          </p>

          <div className="flex flex-wrap gap-4 items-center">
            <NavLink to="/country">
              <button className="btn btn-darken btn-inline bg-primary text-white hover:bg-teal-600 border-none font-extrabold shadow-lg flex items-center gap-2">
                <span>Start Exploring</span> <FaLongArrowAltRight />
              </button>
            </NavLink>
            
            <NavLink to="/compare">
              <button className="btn btn-inline bg-amber-500 hover:bg-amber-400 text-slate-900 border-none font-black shadow-lg flex items-center gap-2">
                <FaBalanceScale /> <span>Compare Nations</span>
              </button>
            </NavLink>
          </div>
        </div>

        <div className="hero-image flex items-center justify-center">
          <Hero3DStack />
        </div>
      </div>
    </main>
  );
};
