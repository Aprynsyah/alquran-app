import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import axios from 'axios';
import './SurahDetail.css';

const SurahDetail = () => {
  const [surah, setSurah] = useState(null);
  const [verses, setVerses] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const { surahNumber } = useParams();

  useEffect(() => {
    setIsLoading(true);
    axios
      .get(`https://equran.id/api/v2/surat/${surahNumber}`)
      .then((response) => {
        setSurah(response.data.data);
        setVerses(response.data.data.ayat);
        setIsLoading(false);
      })
      .catch((error) => {
        console.error('Error fetching surah details:', error);
        setSurah(null); // Set surah to null on error to show loading/error state
        setIsLoading(false);
      });
  }, [surahNumber]);

  if (isLoading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p className="loading-text">Memuat...</p>
      </div>
    );
  }

  if (!surah || !surah.nama) {
    return (
      <div className="error-container">
        <p className="error-text">Surah tidak ditemukan atau terjadi kesalahan.</p>
        <Link to="/surah" className="back-link-button">Kembali ke Daftar Surah</Link>
      </div>
    );
  }

  return (
    <div className="surah-detail-container">
      <header className="detail-header">
        <div className="header-links">
          <Link to="/surah" className="back-link">
            <i className="fas fa-arrow-left"></i>
          </Link>
        </div>
        <h1 className="surah-title">
          {surah.namaLatin}
          <span className="surah-subtitle">{surah.arti}</span>
        </h1>
        <p className="surah-meta">{surah.tempatTurun} • {surah.jumlahAyat} Ayat</p>
      </header>

      <main className="verses-list">
        {verses.map((verse) => (
          <div key={verse.nomorAyat} className="verse-card">
            <span className="verse-number">{verse.nomorAyat}</span>
            <div className="verse-content">
              <p className="verse-text-arabic">{verse.teksArab}</p>
              <div className="verse-translation-block">
                <p className="verse-text-latin">{verse.teksLatin}</p>
                <p className="verse-text-indonesia">{verse.teksIndonesia}</p>
              </div>
            </div>
          </div>
        ))}
      </main>
    </div>
  );
};

export default SurahDetail;