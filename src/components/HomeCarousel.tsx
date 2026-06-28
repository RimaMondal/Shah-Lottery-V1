import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Ticket, Flame, Calendar, Clock } from 'lucide-react';
import { Lottery } from '../db';
import { Countdown } from './Countdown';

interface HomeCarouselProps {
  lotteries: Lottery[];
  onBuyTicket: (lottery: Lottery) => void;
}

export const HomeCarousel: React.FC<HomeCarouselProps> = ({ lotteries, onBuyTicket }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Filter only active lotteries for the carousel
  const activeLotteries = lotteries.filter(l => l.status === 'active');

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % activeLotteries.length);
    }, 6000); // Autoplay every 6s
    return () => clearInterval(timer);
  }, [activeLotteries.length]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? activeLotteries.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % activeLotteries.length);
  };

  if (activeLotteries.length === 0) {
    return (
      <div className="bg-slate-900 rounded-2xl h-80 flex items-center justify-center text-slate-400">
        No active lotteries available.
      </div>
    );
  }

  const current = activeLotteries[currentIndex];
  // Calculate fake progress percentage for ticket sales
  const salesProgress = Math.round((current.soldCount / current.totalCount) * 100);

  return (
    <div className="relative overflow-hidden bg-brand-navy rounded-3xl p-6 sm:p-10 text-white shadow-xl min-h-[420px] flex flex-col justify-between">
      {/* Background Decos */}
      <div className="absolute right-0 bottom-0 w-96 h-96 bg-brand-navy-medium opacity-20 blur-3xl rounded-full -mr-20 -mb-20 pointer-events-none" />
      <div className="absolute left-1/3 top-10 w-48 h-48 bg-brand-blue opacity-10 blur-2xl rounded-full pointer-events-none" />

      {/* Header Info */}
      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-brand-gold border border-white/10">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-green opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-green"></span>
            </span>
            Featured Draw
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white tracking-tight">
            {current.name}
          </h2>
          <p className="text-slate-300 max-w-xl text-sm sm:text-base leading-relaxed">
            {current.description}
          </p>
        </div>

        {/* Big Prize Block */}
        <div className="bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl p-5 md:text-right min-w-[240px]">
          <span className="text-[10px] uppercase font-bold tracking-widest text-brand-blue-b block mb-1">
            Grand First Prize
          </span>
          <span className="text-4xl sm:text-5xl font-extrabold text-brand-gold tracking-tight block">
            {current.firstPrize}
          </span>
          <span className="text-xs text-slate-300 mt-1 block">
            + Guaranteed consolation prizes worth 20% value
          </span>
        </div>
      </div>

      {/* Timer & Meta & Buy Row */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mt-8 border-t border-white/10 pt-6">
        {/* Countdown */}
        <div className="lg:col-span-4 space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">
            Sales Closing In
          </span>
          <Countdown drawDate={current.drawDate} closeTime={current.salesCloseTime} />
        </div>

        {/* Info Grid */}
        <div className="lg:col-span-5 grid grid-cols-2 gap-4">
          <div className="bg-white/5 p-3.5 rounded-xl border border-white/5 flex items-center gap-3">
            <Calendar className="w-5 h-5 text-brand-gold flex-shrink-0" />
            <div>
              <span className="text-[9px] uppercase font-bold text-slate-400 block leading-tight">Draw Date</span>
              <span className="text-sm font-bold text-white block">{current.drawDate}</span>
            </div>
          </div>
          <div className="bg-white/5 p-3.5 rounded-xl border border-white/5 flex items-center gap-3">
            <Clock className="w-5 h-5 text-brand-gold flex-shrink-0" />
            <div>
              <span className="text-[9px] uppercase font-bold text-slate-400 block leading-tight">Draw Time</span>
              <span className="text-sm font-bold text-white block">{current.salesCloseTime} IST</span>
            </div>
          </div>
        </div>

        {/* Buy Now Button & Price */}
        <div className="lg:col-span-3 flex flex-col gap-3">
          <div className="flex items-baseline justify-between">
            <span className="text-xs text-slate-400 font-bold uppercase">Price</span>
            <span className="text-2xl font-black text-brand-gold">₹{current.ticketPrice} <span className="text-xs font-normal text-slate-300">/ ticket</span></span>
          </div>
          <button
            onClick={() => onBuyTicket(current)}
            className="w-full bg-brand-gold hover:bg-brand-gold-dark text-slate-900 font-bold py-3.5 px-6 rounded-xl transition-all shadow-lg hover:shadow-brand-gold/20 flex items-center justify-center gap-2 hover:-translate-y-0.5 active:translate-y-0"
          >
            <Ticket className="w-5 h-5" />
            Buy Ticket Now
          </button>
        </div>
      </div>

      {/* Progress & Left count */}
      <div className="relative z-10 mt-6 bg-black/20 p-4 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex-1 space-y-1.5">
          <div className="flex items-center justify-between text-xs font-bold text-slate-300">
            <span>Tickets Booked</span>
            <span className="text-brand-gold">{salesProgress}% ({current.soldCount.toLocaleString()} / {current.totalCount.toLocaleString()})</span>
          </div>
          <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${salesProgress}%` }}
              transition={{ duration: 1 }}
              className="h-full bg-brand-gold"
            />
          </div>
        </div>
        <div className="flex items-center gap-2 text-brand-red font-bold text-xs bg-brand-red/10 border border-brand-red/20 px-3.5 py-2 rounded-lg flex-shrink-0">
          <Flame className="w-4 h-4 animate-bounce" />
          <span>Only {current.totalCount - current.soldCount} tickets left!</span>
        </div>
      </div>

      {/* Manual arrows */}
      <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center z-10">
        <button
          onClick={handlePrev}
          className="bg-white/10 hover:bg-white/20 hover:scale-105 active:scale-95 transition-all text-white p-2.5 rounded-full border border-white/5 backdrop-blur-md hidden sm:block"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
      </div>
      <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center z-10">
        <button
          onClick={handleNext}
          className="bg-white/10 hover:bg-white/20 hover:scale-105 active:scale-95 transition-all text-white p-2.5 rounded-full border border-white/5 backdrop-blur-md hidden sm:block"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Carousel Dots Indicator */}
      <div className="flex justify-center gap-2 mt-4 relative z-10">
        {activeLotteries.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentIndex(i)}
            className={`h-2.5 rounded-full transition-all ${
              i === currentIndex ? 'bg-brand-gold w-6' : 'bg-white/20 w-2.5'
            }`}
          />
        ))}
      </div>
    </div>
  );
};
