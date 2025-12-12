import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import axios from 'axios';

const SurahDetail = () => {
  const [surah, setSurah] = useState(null);
  const [verses, setVerses] = useState([]);
  const { surahNumber } = useParams();

  useEffect(() => {
    axios
      .get(`https://equran.id/api/v2/surat/${surahNumber}`)
      .then((response) => {
        setSurah(response.data.data);
        setVerses(response.data.data.ayat);
      })
      .catch((error) => console.error('Error fetching surah details:', error));
  }, [surahNumber]);

  if (!surah) {
    return <p className="text-center text-white">Loading...</p>;
  }

  return (
    <div className="p-6 bg-white rounded-lg shadow-lg max-w-3xl mx-auto">
      <div className="flex justify-between items-center">
        <Link to="/" className="text-blue-600 hover:underline">
          <i className="fas fa-home text-2xl"></i>
        </Link>
        <Link to="/surah" className="text-blue-600 hover:underline">
          <i className="fas fa-list text-2xl"></i>
        </Link>
      </div>
      <h2 className="text-2xl font-bold text-center mt-4 text-green-800">
        {surah.namaLatin} ({surah.arti})
      </h2>
      <p className="text-center text-sm mt-2 text-gray-600">{surah.tempatTurun}</p>

      <div className="mt-6 space-y-4">
        {verses.map((verse) => (
          <div key={verse.nomorAyat} className="p-4 bg-gradient-to-r from-green-100 to-blue-100 rounded-lg shadow-md">
            <p className="text-right text-xl font-arabic text-green-900">{verse.teksArab}</p>
            <p className="text-sm italic mt-2 text-gray-700">{verse.teksLatin}</p> {/* Menambahkan teks transliterasi */}
            <p className="text-sm mt-2 text-gray-800">{verse.teksIndonesia}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SurahDetail;
