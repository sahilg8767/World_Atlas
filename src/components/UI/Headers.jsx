import { NavLink } from "react-router-dom";
import { GiHamburgerMenu } from "react-icons/gi";
import { FaSun, FaMoon, FaBalanceScale } from "react-icons/fa";
import { useState } from "react";
import { useTheme } from "../../context/ThemeContext";

export const Headers = () => {
  const [show, setShow] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const handleButtonToggle = () => {
    setShow(!show);
  };

  return (
    <>
      <header>
        <div className="container">
          <div className="grid navbar-grid items-center">
            <div className="Logo">
              <NavLink to="/" className="flex items-center gap-2">
                <h1 className="gradient-text">WorldAtlas</h1>
              </NavLink>
            </div>

            <nav className={show ? "menu-mobile" : "menu-web"}>
              <ul>
                <li>
                  <NavLink to="/" onClick={() => setShow(false)}>Home</NavLink>
                </li>
                <li>
                  <NavLink to="/about" onClick={() => setShow(false)}>About</NavLink>
                </li>
                <li>
                  <NavLink to="/country" onClick={() => setShow(false)}>Countries</NavLink>
                </li>
                <li>
                  <NavLink to="/compare" onClick={() => setShow(false)} style={{ color: "var(--primary-color)" }}>
                    <FaBalanceScale style={{ marginRight: "0.4rem" }} />
                    Compare
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/contact" onClick={() => setShow(false)}>Contact</NavLink>
                </li>
              </ul>
            </nav>

            <div className="ham-menu">
              <button onClick={handleButtonToggle}>
                <GiHamburgerMenu />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Floating Action Button for Dark / Light Theme Toggle */}
      <button
        onClick={toggleTheme}
        className="theme-fab-btn"
        title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
      >
        {theme === "dark" ? <FaSun /> : <FaMoon style={{ color: "#4f46e5" }} />}
      </button>
    </>
  );
};
