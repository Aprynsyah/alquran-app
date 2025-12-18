import React, { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  NavLink,
} from "react-router-dom";
import HomePage from "./components/HomePage.js";
import SurahList from "./components/SurahList";
import SurahDetail from "./components/SurahDetail";

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  const navLinkClass = ({ isActive }) =>
    isActive
      ? "text-yellow-400 font-bold transition duration-300"
      : "text-white hover:text-yellow-400 transition duration-300";

  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-b from-gray-800 to-black text-gray-200 flex flex-col">
        {/* Header */}
        <header className="bg-gradient-to-r from-gray-900 to-gray-800 text-white py-4 shadow-md sticky top-0 z-50">
          <div className="container mx-auto flex justify-between items-center px-6">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <i className="fas fa-mosque text-2xl text-yellow-400"></i>
              <h1 className="text-2xl font-extrabold">Al-Qur'an Digital</h1>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden md:flex space-x-6">
              <NavLink to="/" className={navLinkClass}>
                Home
              </NavLink>
              <NavLink to="/surah" className={navLinkClass}>
                Surah
              </NavLink>
              <NavLink to="/about" className={navLinkClass}>
                About
              </NavLink>
            </nav>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={toggleMenu}
                className="text-white focus:outline-none"
              >
                <i className="fas fa-bars text-2xl"></i>
              </button>
            </div>
          </div>

          {/* Mobile Nav */}
          <nav
            className={`md:hidden bg-gray-800 overflow-hidden transition-all duration-500 ${
              isMenuOpen ? "max-h-60" : "max-h-0"
            }`}
          >
            <NavLink
              to="/"
              onClick={closeMenu}
              className="block px-6 py-3 hover:bg-gray-700 transition duration-300"
            >
              Home
            </NavLink>
            <NavLink
              to="/surah"
              onClick={closeMenu}
              className="block px-6 py-3 hover:bg-gray-700 transition duration-300"
            >
              Surah
            </NavLink>
            <NavLink
              to="/about"
              onClick={closeMenu}
              className="block px-6 py-3 hover:bg-gray-700 transition duration-300"
            >
              About
            </NavLink>
          </nav>
        </header>

        {/* Main */}
        <main className="flex-grow container mx-auto px-6 py-8 animate-fadeIn">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/surah" element={<SurahList />} />
            <Route path="/surah/:surahNumber" element={<SurahDetail />} />
          </Routes>
        </main>

        {/* Footer */}
        <footer className="bg-gradient-to-r from-gray-900 to-gray-800 text-white py-4 text-center shadow-md mt-6">
          <p className="flex justify-center items-center gap-2">
            <i className="fas fa-quran text-yellow-400"></i>
            &copy; {new Date().getFullYear()} Al-Qur'an Digital by Apriyansyah
          </p>
        </footer>
      </div>
    </Router>
  );
};

export default App;
