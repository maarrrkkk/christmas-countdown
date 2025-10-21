'use client';

import { useState, useEffect } from 'react';
import Footer from '../components/footer';

export default function Home() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  const [backgroundClass, setBackgroundClass] = useState('bg-gradient-to-b from-red-500 to-green-500');

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date();
      const currentYear = now.getFullYear();
      let christmas = new Date(currentYear, 11, 25); // Dec 25

      if (now > christmas) {
        christmas = new Date(currentYear + 1, 11, 25);
      }

      const difference = christmas.getTime() - now.getTime();

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        setTimeLeft({ days, hours, minutes, seconds });
      }
    };

    const updateBackground = () => {
      const now = new Date();
      const hour = now.getHours();

      // Morning/Sunrise: 6 AM to 12 PM - warm gradient
      if (hour >= 6 && hour < 12) {
        setBackgroundClass('bg-gradient-to-b from-orange-300 via-yellow-200 to-blue-300');
      }
      // Afternoon: 12 PM to 6 PM - original Christmas gradient
      else if (hour >= 12 && hour < 18) {
        setBackgroundClass('bg-gradient-to-b from-red-500 to-green-500');
      }
      // Evening/Sunset to Night: 6 PM to 6 AM - dark with stars
      else {
        setBackgroundClass('bg-gradient-to-b from-purple-900 via-blue-900 to-black relative');
      }
    };

    calculateTimeLeft();
    updateBackground();

    const timer = setInterval(() => {
      calculateTimeLeft();
      updateBackground();
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className={`font-sans grid grid-rows-[1fr_20px] items-center justify-items-center min-h-screen p-4 sm:p-8 pb-16 sm:pb-20 gap-8 sm:gap-16 md:p-20 ${backgroundClass}`}>
      {/* Stars and shooting stars for night background */}
      {backgroundClass.includes('purple-900') && (
        <div className="absolute inset-0 overflow-hidden">
          {/* Static stars */}
          <div className="absolute top-10 left-10 w-1 h-1 bg-white rounded-full animate-pulse"></div>
          <div className="absolute top-20 right-20 w-1 h-1 bg-white rounded-full animate-pulse delay-1000"></div>
          <div className="absolute top-32 left-1/4 w-1 h-1 bg-white rounded-full animate-pulse delay-500"></div>
          <div className="absolute top-40 right-1/3 w-1 h-1 bg-white rounded-full animate-pulse delay-1500"></div>
          <div className="absolute top-52 left-2/3 w-1 h-1 bg-white rounded-full animate-pulse delay-2000"></div>
          <div className="absolute top-64 right-10 w-1 h-1 bg-white rounded-full animate-pulse delay-2500"></div>
          <div className="absolute top-72 left-1/2 w-1 h-1 bg-white rounded-full animate-pulse delay-3000"></div>
          <div className="absolute top-80 right-1/4 w-1 h-1 bg-white rounded-full animate-pulse delay-3500"></div>

          {/* Shooting stars */}
          <div className="absolute top-16 left-1/5 w-px h-8 bg-gradient-to-b from-transparent to-white transform -rotate-12 animate-shooting-star"></div>
          <div className="absolute top-24 right-1/5 w-px h-6 bg-gradient-to-b from-transparent to-white transform rotate-12 animate-shooting-star delay-2000"></div>
          <div className="absolute top-48 left-3/4 w-px h-10 bg-gradient-to-b from-transparent to-white transform -rotate-6 animate-shooting-star delay-4000"></div>
        </div>
      )}

      <main className="flex flex-col gap-4 sm:gap-8 row-start-1 items-center text-white relative z-20 px-4">
        <h1 className="text-1xl sm:text-2xl md:text-4xl lg:text-6xl font-bold text-center drop-shadow-lg">
          🎄 Christmas Countdown 🎄
        </h1>
        <div className="flex gap-4 sm:gap-6 md:gap-8 text-center flex-wrap justify-center">
          <div className="flex flex-col items-center">
            <span className="text-2xl sm:text-4xl md:text-5xl font-mono font-bold">{timeLeft.days}</span>
            <span className="text-sm sm:text-base md:text-lg uppercase">Days</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-2xl sm:text-4xl md:text-5xl font-mono font-bold">{timeLeft.hours}</span>
            <span className="text-sm sm:text-base md:text-lg uppercase">Hours</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-2xl sm:text-4xl md:text-5xl font-mono font-bold">{timeLeft.minutes}</span>
            <span className="text-sm sm:text-base md:text-lg uppercase">Minutes</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-2xl sm:text-4xl md:text-5xl font-mono font-bold">{timeLeft.seconds}</span>
            <span className="text-sm sm:text-base md:text-lg uppercase">Seconds</span>
          </div>
        </div>
        <p className="text-lg sm:text-xl text-center">
          Until Christmas arrives! 🎅
        </p>
      </main>
      <div className="relative z-30">
        <Footer />
      </div>
    </div>
  );
}
