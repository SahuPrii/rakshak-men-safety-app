import React, { useContext } from "react";
import { Menu, X, Shield, Moon, Sun } from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthProvider";
import Popup from "./Popup";

const Header = () => {
  const { isOpen, setIsOpen, handleClick, setIsLogin, isUserLogIn, darkMode, setDarkMode } =
    useContext(AuthContext);
  const navigate = useNavigate();

  return (
    <div className="w-full bg-[#1565C0] dark:bg-[#0D2137] pb-5 pt-2.5 transition-colors duration-300">
      <nav className="w-full flex justify-between p-2.5 items-center">
        {/* Logo */}
        <div className="h-10 pl-5 flex items-center gap-2 cursor-pointer" onClick={() => navigate("/")}>
          <Shield size={32} color="white" />
          <span className="text-white text-xl font-bold tracking-wide">Rakshak</span>
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden pr-3 flex items-center gap-3">
          {/* Dark mode toggle mobile */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="text-white p-1 rounded-full hover:bg-blue-700 transition"
          >
            {darkMode ? <Sun size={22} /> : <Moon size={22} />}
          </button>
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={30} color="white" /> : <Menu size={30} color="white" />}
          </button>
        </div>

        {/* Nav Links */}
        <div className={`md:flex md:items-center gap-4 md:static absolute z-50 top-16 left-0 w-full bg-[#1565C0] dark:bg-[#0D2137] md:w-auto transition-all duration-300 ease-in-out ${isOpen ? "block" : "hidden md:flex"}`}>
          <ul className="flex flex-col md:flex-row md:gap-4 text-white font-bold text-base items-center p-4 md:p-0">
            {[
              { to: "/", label: "Home" },
              { to: "/about", label: "About" },
              { to: "/services", label: "Services" },
              { to: "/helplines", label: "📞 Helplines" },
              { to: "/blog", label: "Blog" },
              { to: "/contact", label: "Contact" },
            ].map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={handleClick}
                className={({ isActive }) =>
                  `py-2 px-3 md:py-0 cursor-pointer rounded transition ${
                    isActive
                      ? "text-yellow-300 font-bold"
                      : "hover:text-blue-200"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </ul>

          <div className="flex items-center gap-3 px-4 md:px-0">
            {/* Dark mode toggle desktop */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="hidden md:flex items-center justify-center w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white transition"
              title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {isUserLogIn ? (
              <Popup />
            ) : (
              <div className="flex flex-col md:flex-row gap-2 pb-4 md:pb-0">
                <NavLink
                  to="/auth"
                  onClick={() => { setIsLogin(true); setIsOpen(false); }}
                  className="bg-white text-[#1565C0] font-bold text-sm text-center px-5 py-2 rounded-lg hover:bg-blue-50 transition"
                >
                  Login
                </NavLink>
                <NavLink
                  to="/auth"
                  onClick={() => { setIsLogin(false); setIsOpen(false); }}
                  className="bg-[#0D47A1] font-bold text-sm text-center text-white px-5 py-2 rounded-lg hover:bg-blue-900 transition"
                >
                  Sign Up
                </NavLink>
              </div>
            )}
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Header;
