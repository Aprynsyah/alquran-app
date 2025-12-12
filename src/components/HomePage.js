import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import './HomePage.css';

const HomePage = () => {
  const [dailyAyat, setDailyAyat] = useState(null);
  const [nextPrayerTime, setNextPrayerTime] = useState(null);
  const [countdown, setCountdown] = useState('');

  useEffect(() => {
    fetchRandomAyat();
    fetchNextPrayerTime();
    calculateCountdown();
  }, []);

  const fetchRandomAyat = async () => {
    try {
      const response = await axios.get('https://api.alquran.cloud/v1/ayah/random');
      const ayat = response.data.data;

      setDailyAyat({
        surahName: ayat.surah.englishName,
        teksArab: ayat.text,
        teksIndonesia: ayat.translation,
        surahNumber: ayat.surah.number,
        ayatNumber: ayat.numberInSurah,
      });
    } catch (error) {
      console.error('Error fetching random ayat:', error);
    }
  };

  const fetchNextPrayerTime = async () => {
    try {
      const response = await axios.get('https://api.aladhan.com/v1/timingsByCity?city=Jakarta&country=Indonesia&method=2');
      const prayerTimes = response.data.data.timings;
      const now = new Date();
      const currentHour = now.getHours();
      const prayerKeys = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"];
      let nextPrayer = "Fajr"; 

      for (const key of prayerKeys) {
        const [hour] = prayerTimes[key].split(":").map(Number);
        if (hour > currentHour) {
          nextPrayer = key;
          break;
        }
      }

      setNextPrayerTime({
        name: nextPrayer,
        time: prayerTimes[nextPrayer],
      });
    } catch (error) {
      console.error('Error fetching next prayer time:', error);
    }
  };

  const calculateCountdown = () => {
    const targetDate = new Date('2025-03-20'); // Ganti dengan tanggal awal bulan puasa yang sesuai
    const now = new Date();
    const timeDiff = targetDate.getTime() - now.getTime();
    const daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24));
    setCountdown(`${daysDiff} hari lagi menuju bulan puasa`);
  };

  return (
    <div className="text-center text-gray-800 min-h-screen py-10 flex flex-col items-center justify-center space-y-10">
      <div className="marquee-container">
        <div className="marquee">Selamat Datang di Al-Qur'an Digital | @aprynsyah</div>
      </div>

      <Link
        to="/surah"
        className="inline-block px-8 py-4 bg-yellow-500 text-white font-bold rounded-full shadow-lg hover:bg-yellow-600 transition duration-300 transform hover:scale-105"
      >
        <i className="fas fa-search"></i> Mulai Menjelajah
      </Link>

      <div className="flex flex-wrap justify-center gap-8 mt-10">
        {countdown && (
          <div className="p-6 flex flex-col items-center rounded-lg shadow-lg max-w-xs border border-blue-200 bg-white">
            <h3 className="text-2xl font-bold text-blue-500 mb-4">
              <i className="fas fa-calendar-alt"></i> Penghitung Mundur Bulan Puasa
            </h3>
            <p className="text-xl text-gray-700">{countdown}</p>
          </div>
        )}

        {dailyAyat && (
          <div className="p-6 flex flex-col items-center rounded-lg shadow-lg max-w-xs border border-blue-200 bg-white">
            <h3 className="text-2xl font-bold text-blue-500 mb-4">
              <i className="fas fa-quran"></i> Ayat Harian
            </h3>
            <p className="text-xl font-arabic text-blue-700">{dailyAyat.teksArab}</p>
            <p className="mt-2 text-gray-700">{dailyAyat.teksIndonesia}</p>
            <Link to={`/surah/${dailyAyat.surahNumber}`} className="text-blue-600 hover:underline mt-2">
              {dailyAyat.surahName} ({dailyAyat.surahNumber}:{dailyAyat.ayatNumber})
            </Link>
          </div>
        )}

        {nextPrayerTime && (
          <div className="p-6 flex flex-col items-center rounded-lg shadow-lg max-w-xs border border-blue-200 bg-white">
            <h3 className="text-2xl font-bold text-blue-500 mb-4">
              <i className="fas fa-clock"></i> Pengingat Shalat
            </h3>
            <p className="text-xl text-gray-700">Shalat berikutnya: {nextPrayerTime.name}</p>
            <p className="mt-2 text-gray-700">Waktu: {nextPrayerTime.time}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default HomePage;
