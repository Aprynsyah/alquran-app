import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import HomePage from './components/HomePage.js'; 
import SurahList from './components/SurahList';
import SurahDetail from './components/SurahDetail';

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-b from-gray-800 to-black text-gray-200 relative">
        <header className="bg-gradient-to-r from-gray-900 to-gray-800 text-white py-6 text-center shadow-md flex justify-between items-center px-10">
          <div className="flex items-center">
            <i className="fas fa-mosque text-3xl mr-3"></i>
            <h1 className="text-3xl font-extrabold">Al-Qur'an Digital</h1>
          </div>
          <nav className="hidden md:flex space-x-4">
            <Link to="/" className="text-white hover:text-yellow-400 transition duration-300">Home</Link>
            <Link to="/surah" className="text-white hover:text-yellow-400 transition duration-300">Surah</Link>
            <Link to="/about" className="text-white hover:text-yellow-400 transition duration-300">About</Link>
          </nav>
          <div className="md:hidden">
            <button onClick={toggleMenu} className="text-white focus:outline-none">
              <i className="fas fa-bars text-2xl"></i>
            </button>
          </div>
        </header>

        {isMenuOpen && (
          <nav className="md:hidden bg-gray-800 text-white py-2">
            <Link to="/" className="block px-4 py-2 hover:bg-gray-700 transition duration-300">Home</Link>
            <Link to="/surah" className="block px-4 py-2 hover:bg-gray-700 transition duration-300">Surah</Link>
            <Link to="/about" className="block px-4 py-2 hover:bg-gray-700 transition duration-300">About</Link>
          </nav>
        )}

        <main className="p-6">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/surah" element={<SurahList />} />
            <Route path="/surah/:surahNumber" element={<SurahDetail />} />
          </Routes>
        </main>

        <footer className="bg-gradient-to-r from-gray-900 to-gray-800 text-white py-4 text-center shadow-md mt-6">
          <p className="flex justify-center items-center">
            <i className="fas fa-quran mr-2"></i>
            &copy; {new Date().getFullYear()} Al-Qur'an Digital
          </p>
        </footer>
      </div>
    </Router>
  );
};

export default App;
