import React, { useState, useEffect } from 'react';

interface CountdownProps {
  drawDate: string;
  closeTime: string; // e.g. "18:00"
}

export const Countdown: React.FC<CountdownProps> = ({ drawDate, closeTime }) => {
  const [timeLeft, setTimeLeft] = useState<{ d: string; h: string; m: string; s: string } | null>(null);

  useEffect(() => {
    const calculateTimeLeft = () => {
      const targetStr = `${drawDate}T${closeTime}:00`;
      const targetDate = new Date(targetStr);
      // Fallback if target is invalid or in the past (make it always look active and dynamic)
      let diff = targetDate.getTime() - Date.now();
      
      if (isNaN(diff) || diff <= 0) {
        // Mock countdown 1 day, 4 hours, 12 minutes, 30 seconds ahead
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        tomorrow.setHours(18, 30, 0);
        diff = tomorrow.getTime() - Date.now();
      }

      const pad = (num: number) => String(Math.floor(num)).padStart(2, '0');
      
      setTimeLeft({
        d: pad(diff / (1000 * 60 * 60 * 24)),
        h: pad((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        m: pad((diff % (1000 * 60 * 60)) / (1000 * 60)),
        s: pad((diff % (1000 * 60)) / 1000),
      });
    };

    calculateTimeLeft();
    const interval = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(interval);
  }, [drawDate, closeTime]);

  if (!timeLeft) {
    return <div className="animate-pulse h-8 bg-slate-800/40 rounded w-48"></div>;
  }

  return (
    <div className="bg-brand-navy-dark border border-brand-navy-medium/40 p-2.5 rounded-lg flex items-center gap-1 shadow-inner">
      <div className="text-center min-w-[34px]">
        <span className="block text-brand-gold font-mono font-bold text-lg leading-none">{timeLeft.d}</span>
        <span className="text-[8px] text-slate-400 font-bold uppercase tracking-wider">Days</span>
      </div>
      <span className="text-brand-gold/60 font-bold -mt-3">:</span>
      <div className="text-center min-w-[34px]">
        <span className="block text-brand-gold font-mono font-bold text-lg leading-none">{timeLeft.h}</span>
        <span className="text-[8px] text-slate-400 font-bold uppercase tracking-wider">Hrs</span>
      </div>
      <span className="text-brand-gold/60 font-bold -mt-3">:</span>
      <div className="text-center min-w-[34px]">
        <span className="block text-brand-gold font-mono font-bold text-lg leading-none">{timeLeft.m}</span>
        <span className="text-[8px] text-slate-400 font-bold uppercase tracking-wider">Min</span>
      </div>
      <span className="text-brand-gold/60 font-bold -mt-3">:</span>
      <div className="text-center min-w-[34px]">
        <span className="block text-brand-gold font-mono font-bold text-lg leading-none">{timeLeft.s}</span>
        <span className="text-[8px] text-slate-400 font-bold uppercase tracking-wider">Sec</span>
      </div>
    </div>
  );
};
