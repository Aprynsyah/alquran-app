/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import './HomePage.css';

const HomePage = () => {
    const [dailyAyat, setDailyAyat] = useState(null);
    const [nextPrayerTime, setNextPrayerTime] = useState(null);
    const [countdown, setCountdown] = useState('');
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            setIsLoading(true);
            try {
                await Promise.all([
                    fetchRandomAyat(),
                    fetchNextPrayerTime(),
                    calculateCountdown(),
                ]);
            } catch (error) {
                console.error("Failed to fetch data:", error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchData();
    }, []);

    const fetchRandomAyat = async () => {
        const response = await axios.get('https://api.alquran.cloud/v1/ayah/random');
        const ayat = response.data.data;
        setDailyAyat({
            surahName: ayat.surah.englishName,
            teksArab: ayat.text,
            teksIndonesia: ayat.translation,
            surahNumber: ayat.surah.number,
            ayatNumber: ayat.numberInSurah,
        });
    };

    const fetchNextPrayerTime = async () => {
        const response = await axios.get('https://api.aladhan.com/v1/timingsByCity?city=Jakarta&country=Indonesia&method=2');
        const prayerTimes = response.data.data.timings;
        const now = new Date();
        const prayerKeys = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"];
        let nextPrayer = "Fajr";
        
        for (const key of prayerKeys) {
            const [hour, minute] = prayerTimes[key].split(":").map(Number);
            const prayerTime = new Date(now.getFullYear(), now.getMonth(), now.getDate(), hour, minute, 0);
            if (prayerTime > now) {
                nextPrayer = key;
                break;
            }
        }
        
        setNextPrayerTime({
            name: nextPrayer,
            time: prayerTimes[nextPrayer],
        });
    };

    const calculateCountdown = () => {
        const targetDate = new Date('2026-02-18');
        const now = new Date();
        const timeDiff = targetDate.getTime() - now.getTime();
        if (timeDiff > 0) {
            const daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24));
            setCountdown(`${daysDiff} hari lagi menuju bulan puasa`);
        } else {
            setCountdown('Bulan puasa telah tiba!');
        }
    };

    return (
        <div className="app-container">
            <header className="app-header">
                <h1 className="app-title">Al-Qur'an Digital</h1>
                <p className="app-subtitle">Aplikasi Al-Qur'an di Genggaman Anda</p>
                <Link to="/surah" className="start-button">
                    Mulai Menjelajah <i className="fas fa-arrow-right"></i>
                </Link>
            </header>

            <main className="content-area">
                {isLoading ? (
                    <div className="loading-state">
                        <div className="spinner"></div>
                        <p>Memuat data...</p>
                    </div>
                ) : (
                    <section className="card-section">
                        {dailyAyat && (
                            <div className="card card--main">
                                <h2 className="card-header">Ayat Harian</h2>
                                <div className="ayat-content">
                                    <p className="ayat-text">{dailyAyat.teksArab}</p>
                                    <div className="ayat-details">
                                        <p className="ayat-translation">{dailyAyat.teksIndonesia}</p>
                                        <Link to={`/surah/${dailyAyat.surahNumber}`} className="card-link">
                                            {dailyAyat.surahName} ({dailyAyat.surahNumber}:{dailyAyat.ayatNumber})
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        )}

                        <div className="side-cards">
                            {nextPrayerTime && (
                                <div className="card card--side">
                                    <h2 className="card-header">Pengingat Shalat</h2>
                                    <div className="card-body">
                                        <i className="fas fa-clock icon"></i>
                                        <p className="info-text">Shalat berikutnya:</p>
                                        <p className="highlight-text">{nextPrayerTime.name}</p>
                                        <p className="info-text">Waktu: {nextPrayerTime.time}</p>
                                    </div>
                                </div>
                            )}

                            {countdown && (
                                <div className="card card--side">
                                    <h2 className="card-header">Penghitung Mundur</h2>
                                    <div className="card-body">
                                        <i className="fas fa-calendar-alt icon"></i>
                                        <p className="info-text">Menuju Ramadhan:</p>
                                        <p className="highlight-text">{countdown}</p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </section>
                )}
            </main>
        </div>
    );
};

export default HomePage;