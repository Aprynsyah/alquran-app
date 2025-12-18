import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './SurahList.css'; 

const SurahList = () => {
  const [surahs, setSurahs] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    axios
      .get('https://equran.id/api/v2/surat')
      .then((response) => {
        setSurahs(response.data.data);
        setIsLoading(false);
      })
      .catch((error) => {
        console.error('Error fetching surahs:', error);
        setIsLoading(false);
      });
  }, []);

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const filteredSurahs = surahs.filter((surah) =>
    surah.namaLatin.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="surah-list-container">
      <header className="page-header">
        <Link to="/" className="home-link">
          <i className="fas fa-arrow-left"></i>
        </Link>
        <h1 className="page-title">Daftar Surah</h1>
      </header>
      
      <div className="search-bar-container">
        <input
          type="text"
          placeholder="Cari Surah..."
          value={searchTerm}
          onChange={handleSearchChange}
          className="search-input"
        />
        <i className="fas fa-search search-icon"></i>
      </div>

      {isLoading ? (
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Memuat daftar Surah...</p>
        </div>
      ) : (
        <div className="surah-grid">
          {filteredSurahs.map((surah) => (
            <Link
              to={`/surah/${surah.nomor}`}
              key={surah.nomor}
              className="surah-card"
            >
              <div className="card-number-bg">{surah.nomor}</div>
              <div className="card-content">
                <div className="surah-title-group">
                  <h2 className="surah-name">{surah.namaLatin}</h2>
                  <i className="fas fa-quran surah-icon"></i> {/* Icon Al-Qur'an */}
                </div>
                <p className="surah-translation">{surah.arti}</p>
                <div className="surah-info">
                  <p><i className="fas fa-file-alt info-icon"></i> {surah.jumlahAyat} Ayat</p>
                  <p>
                    <i className={`fas ${surah.tempatTurun === 'Mekah' ? 'fa-mosque' : 'fa-kaaba'} info-icon`}></i>
                    {surah.tempatTurun}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default SurahList;