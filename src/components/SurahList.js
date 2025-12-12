import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const SurahList = () => {
  const [surahs, setSurahs] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    axios
      .get('https://equran.id/api/v2/surat')
      .then((response) => {
        setSurahs(response.data.data);
      })
      .catch((error) => console.error('Error fetching surahs:', error));
  }, []);

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const filteredSurahs = surahs.filter((surah) =>
    surah.namaLatin.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <Link to="/" className="text-blue-600 hover:underline">
        <i className="fas fa-home text-2xl"></i>
      </Link>
      <div className="mt-4">
        <input
          type="text"
          placeholder="Cari Surah..."
          value={searchTerm}
          onChange={handleSearchChange}
          className="w-full p-2 mb-4 border border-gray-300 rounded-md"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSurahs.map((surah) => (
            <Link
              to={`/surah/${surah.nomor}`}
              key={surah.nomor}
              className="p-6 bg-white rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition duration-300"
            >
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-lg font-bold text-green-800">{surah.namaLatin}</h2>
                  <p className="text-sm text-gray-600">{surah.arti}</p>
                </div>
                <span className="text-green-700 font-bold text-lg">{surah.nomor}</span>
              </div>
              <p className="text-xs text-gray-500 mt-4">{surah.jumlahAyat} Ayat</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SurahList;
