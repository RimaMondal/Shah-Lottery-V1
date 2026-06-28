import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Calendar, Clock, Ticket, Flame, Check } from 'lucide-react';
import { Lottery } from '../db';

interface CarouselProps {
  lotteries: Lottery[];
  onSelect: (lotteryId: string) => void;
}

export const Carousel: React.FC<CarouselProps> = ({ lotteries, onSelect }) => {
  const [activeIndex, setActiveSlide] = useState(0);

  // Filter only active lotteries for the slides
  const activeLotteries = lotteries.filter((l) => l.status === 'active');

  useEffect(() => {
    if (activeLotteries.length <= 1) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % activeLotteries.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [activeLotteries.length]);

  if (activeLotteries.length === 0) {
    return (
      <div className="h-64 flex items-center justify-center bg-slate-100 dark:bg-slate-900 rounded-2xl border border-dashed border-slate-300">
        <p className="text-slate-500 font-medium">No active lottery draws available at the moment.</p>
      </div>
    );
  }

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveSlide((prev) => (prev - 1 + activeLotteries.length) % activeLotteries.length);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveSlide((prev) => (prev + 1) % activeLotteries.length);
  };

  const current = activeLotteries[activeIndex];

  // Helper for dynamic gradient based on slide index
  const gradients = [
    'from-indigo-950 via-slate-900 to-indigo-900',
    'from-emerald-950 via-slate-900 to-emerald-900',
    'from-slate-950 via-slate-900 to-slate-950',
    'from-cyan-950 via-slate-900 to-cyan-900',
  ];
  const gradientClass = gradients[activeIndex % gradients.length];

  // Helper to format date beautifully
  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  // Ticket percentage sold
  const soldPercent = Math.round((current.soldCount / current.totalCount) * 100);

  return (
    <div 
      className={`relative w-full overflow-hidden rounded-3xl border border-slate-800 bg-gradient-to-r ${gradientClass} transition-all duration-700 shadow-2xl p-6 md:p-10`}
      id="hero-carousel"
    >
      {/* Background shapes */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-yellow-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Main Slide Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center min-h-[380px]">
        {/* Left Info Column */}
        <div className="lg:col-span-7 flex flex-col justify-center space-y-6 text-white text-left z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-semibold uppercase tracking-wider text-slate-200">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Featured Draw · Closes Soon
          </div>

          <div className="space-y-3">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
              {current.name}
              <span className="block text-yellow-400 mt-2 font-black text-4xl sm:text-5xl md:text-6xl">
                1st Prize: {current.firstPrize}
              </span>
            </h1>
            <p className="text-slate-300 text-sm md:text-base leading-relaxed max-w-lg">
              {current.description || 'Get your official digital tickets today and join thousands of daily winners across India! Secure and authorized.'}
            </p>
          </div>

          {/* Quick specs */}
          <div className="grid grid-cols-3 gap-4 border-y border-white/10 py-4 max-w-md">
            <div>
              <div className="text-2xl font-black text-yellow-400">₹{current.ticketPrice}</div>
              <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Ticket Price</div>
            </div>
            <div>
              <div className="text-lg font-bold text-white flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-emerald-400 shrink-0" />
                {current.category}
              </div>
              <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Category</div>
            </div>
            <div>
              <div className="text-lg font-bold text-white flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-yellow-400 shrink-0" />
                {current.salesCloseTime}
              </div>
              <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Draw Time</div>
            </div>
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4 pt-2">
            <button
              onClick={() => onSelect(current.id)}
              className="px-8 py-3.5 bg-yellow-500 hover:bg-yellow-600 active:scale-95 text-slate-950 font-bold rounded-xl transition-all duration-150 shadow-lg shadow-yellow-500/10 flex items-center gap-2 cursor-pointer text-sm"
              id={`buy-hero-${current.id}`}
            >
              <Ticket className="w-4 h-4" />
              Buy Tickets Now
            </button>
            <div className="flex items-center gap-2 text-xs text-slate-400 font-medium">
              <span className="flex items-center justify-center w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 font-bold text-[10px]">✓</span>
              100% Genuine Tickets
            </div>
          </div>
        </div>

        {/* Right card visualization column */}
        <div className="lg:col-span-5 z-10 w-full">
          <div className="bg-slate-900/90 backdrop-blur-md rounded-2xl p-6 border border-slate-800 shadow-xl space-y-5 text-left text-white">
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 bg-indigo-500/20 border border-indigo-500/30 rounded-xl flex items-center justify-center font-black text-indigo-400">
                  SL
                </div>
                <div>
                  <div className="font-bold text-slate-100">{current.name}</div>
                  <div className="text-xs text-slate-400">Draw Date: {formatDate(current.drawDate)}</div>
                </div>
              </div>
              <span className="bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold px-2 py-0.5 rounded-full tracking-wider uppercase">
                Active
              </span>
            </div>

            {/* Countdown timer visualization */}
            <div className="bg-slate-950/80 rounded-xl p-4 border border-slate-800/80 text-center relative overflow-hidden">
              <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2.5">
                Sales Close Countdown
              </div>
              <div className="grid grid-cols-4 gap-2 max-w-xs mx-auto">
                <div className="bg-slate-900 rounded-lg p-2 border border-slate-800">
                  <div className="font-mono text-xl font-black text-yellow-400">02</div>
                  <div className="text-[8px] text-slate-500 uppercase font-semibold">Days</div>
                </div>
                <div className="bg-slate-900 rounded-lg p-2 border border-slate-800">
                  <div className="font-mono text-xl font-black text-yellow-400">14</div>
                  <div className="text-[8px] text-slate-500 uppercase font-semibold">Hours</div>
                </div>
                <div className="bg-slate-900 rounded-lg p-2 border border-slate-800">
                  <div className="font-mono text-xl font-black text-yellow-400">33</div>
                  <div className="text-[8px] text-slate-500 uppercase font-semibold">Mins</div>
                </div>
                <div className="bg-slate-900 rounded-lg p-2 border border-slate-800">
                  <div className="font-mono text-xl font-black text-yellow-400">08</div>
                  <div className="text-[8px] text-slate-500 uppercase font-semibold">Secs</div>
                </div>
              </div>
            </div>

            {/* Progress bar */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-slate-400">Tickets Available</span>
                <span className="text-rose-400 flex items-center gap-1">
                  <Flame className="w-3.5 h-3.5 text-rose-500 animate-pulse" />
                  {current.totalCount - current.soldCount} remaining
                </span>
              </div>
              <div className="w-full h-2.5 bg-slate-950 rounded-full overflow-hidden border border-slate-850">
                <div 
                  className="h-full bg-gradient-to-r from-yellow-500 to-amber-400 rounded-full transition-all duration-1000"
                  style={{ width: `${soldPercent}%` }}
                />
              </div>
              <div className="flex justify-between text-[10px] text-slate-500 font-bold">
                <span>{soldPercent}% Sold</span>
                <span>Total: {current.totalCount.toLocaleString()}</span>
              </div>
            </div>

            {/* Purchase statistics */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="bg-slate-950/40 rounded-lg p-2.5 border border-slate-850 text-center">
                <div className="text-sm font-bold text-slate-100">{current.soldCount.toLocaleString()}</div>
                <div className="text-[9px] text-slate-500 font-bold uppercase tracking-wider">Sold Out</div>
              </div>
              <div className="bg-slate-950/40 rounded-lg p-2.5 border border-slate-850 text-center">
                <div className="text-sm font-bold text-slate-100">₹{current.ticketPrice}</div>
                <div className="text-[9px] text-slate-500 font-bold uppercase tracking-wider">Per Ticket</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Manual Slide Navigation Arrows */}
      {activeLotteries.length > 1 && (
        <>
          <button
            onClick={handlePrev}
            className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/40 hover:bg-black/60 rounded-full border border-white/10 flex items-center justify-center text-white active:scale-90 transition-all z-20 cursor-pointer hidden md:flex"
            aria-label="Previous draw"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={handleNext}
            className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/40 hover:bg-black/60 rounded-full border border-white/10 flex items-center justify-center text-white active:scale-90 transition-all z-20 cursor-pointer hidden md:flex"
            aria-label="Next draw"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </>
      )}

      {/* Slide Indicators / Dots */}
      {activeLotteries.length > 1 && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 z-20">
          {activeLotteries.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveSlide(i)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                activeIndex === i ? 'bg-yellow-400 w-6' : 'bg-white/30'
              }`}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
};
