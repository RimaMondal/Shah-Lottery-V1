import React, { useState } from 'react';
import { Search, Flame, Calendar, ArrowUpDown, Sparkles } from 'lucide-react';
import { Lottery, LocalDatabase } from '../db';

interface LotteriesViewProps {
  lotteries: Lottery[];
  onSelect: (lottery: Lottery) => void;
}

export const LotteriesView: React.FC<LotteriesViewProps> = ({ lotteries, onSelect }) => {
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortOption, setSortSortOption] = useState<string>('drawDate-asc');

  const settings = LocalDatabase.getSettings();
  const excluded = settings.excludedCategories || [];

  const categories = [
    { id: 'all', label: 'All draws' },
    { id: 'daily', label: 'Daily draws' },
    { id: 'weekly', label: 'Weekly Bumper' },
    { id: 'monthly', label: 'Monthly Mega' },
    { id: 'yearly', label: 'Yearly Super Bumper' },
    { id: 'special', label: 'Special bumpers' },
  ].filter(cat => cat.id === 'all' || !excluded.includes(cat.id));

  // Helper to format date beautifully
  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  // Filter list
  const filtered = lotteries.filter((l) => {
    const isExcluded = excluded.includes(l.category);
    if (isExcluded) return false;
    
    const matchesCat = categoryFilter === 'all' || l.category === categoryFilter;
    const matchesSearch = l.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          l.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  // Sort list
  const sorted = [...filtered].sort((a, b) => {
    if (sortOption === 'price-asc') return a.ticketPrice - b.ticketPrice;
    if (sortOption === 'price-desc') return b.ticketPrice - a.ticketPrice;
    if (sortOption === 'drawDate-asc') return new Date(a.drawDate).getTime() - new Date(b.drawDate).getTime();
    
    // Sort prize by extracting numeric volume approximately
    const getPrizeNum = (p: string) => {
      const cleaned = p.replace(/[^0-9]/g, '');
      return parseInt(cleaned || '0', 10);
    };
    if (sortOption === 'prize-desc') return getPrizeNum(b.firstPrize) - getPrizeNum(a.firstPrize);
    return 0;
  });

  return (
    <div className="flex-1 container py-8 space-y-8 animate-fade-up text-left">
      <div className="space-y-2">
        <div className="text-indigo-600 dark:text-indigo-400 text-xs font-bold uppercase tracking-wider">🎟 Explore draws</div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">All Active Lotteries</h1>
        <p className="text-xs text-slate-500">Pick a licensed draw, customize your ticket numbers and checkout with secure Google Login.</p>
      </div>

      {/* Category Pills Navigation */}
      <div className="flex items-center gap-1.5 border-b border-slate-200 dark:border-slate-800 pb-px overflow-x-auto whitespace-nowrap scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setCategoryFilter(cat.id)}
            className={`px-4 py-2.5 text-xs font-bold border-b-2 tracking-tight transition-all cursor-pointer ${
              categoryFilter === cat.id
                ? 'border-indigo-600 dark:border-indigo-400 text-indigo-600 dark:text-indigo-400'
                : 'border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300 dark:hover:text-slate-300'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Filter Bars Search / Sort */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-center bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-xl shadow-sm">
        <div className="relative w-full md:max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search by lottery name or description..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full text-xs h-10 pl-9 pr-4 border border-slate-200 dark:border-slate-800 rounded-lg bg-slate-50 dark:bg-slate-950 focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto">
          <ArrowUpDown className="w-4 h-4 text-slate-400 shrink-0" />
          <select
            value={sortOption}
            onChange={(e) => setSortSortOption(e.target.value)}
            className="w-full md:w-48 text-xs h-10 border border-slate-200 dark:border-slate-800 rounded-lg bg-slate-50 dark:bg-slate-950 px-2 cursor-pointer focus:outline-none"
          >
            <option value="drawDate-asc">Draw Date (Earliest)</option>
            <option value="prize-desc">Prize Amount (Highest)</option>
            <option value="price-asc">Price (Low to High)</option>
            <option value="price-desc">Price (High to Low)</option>
          </select>
        </div>
      </div>

      {/* Lottery Grid */}
      {sorted.length === 0 ? (
        <div className="text-center py-20 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl bg-white dark:bg-slate-900">
          <Sparkles className="w-12 h-12 text-slate-300 mx-auto mb-4" />
          <h3 className="font-bold text-slate-900 dark:text-white text-base">No Matching Draws</h3>
          <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">We couldn't find any lotteries matching your filter criteria. Try searching a different keyword or category.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sorted.map((lottery) => {
            const soldPercent = Math.round((lottery.soldCount / lottery.totalCount) * 100);
            return (
              <div 
                key={lottery.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div className="p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                      {lottery.category}
                    </span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      lottery.status === 'active' ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-400'
                    }`}>
                      {lottery.status === 'active' ? 'Active' : 'Ended'}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base font-black text-slate-900 dark:text-white leading-tight">{lottery.name}</h3>
                    <p className="text-[10px] text-slate-500 mt-0.5">Draw Date: {formatDate(lottery.drawDate)}</p>
                  </div>

                  <div className="bg-slate-50 dark:bg-slate-950 p-3.5 rounded-xl border border-slate-100 dark:border-slate-850 flex items-center justify-between">
                    <div>
                      <div className="text-[9px] text-slate-500 font-bold uppercase tracking-wider">1st Prize</div>
                      <div className="text-lg font-black text-yellow-500">{lottery.firstPrize}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-[9px] text-slate-500 font-bold uppercase tracking-wider">Ticket</div>
                      <div className="text-sm font-bold text-slate-800 dark:text-slate-200">₹{lottery.ticketPrice}</div>
                    </div>
                  </div>

                  {/* Progress Indicator */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-[10px] font-bold text-slate-500">
                      <span>{soldPercent}% Tickets Sold</span>
                      <span className="text-rose-500 flex items-center gap-0.5 animate-pulse">
                        <Flame className="w-3 h-3 text-rose-500" />
                        {lottery.totalCount - lottery.soldCount} left
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-950 rounded-full overflow-hidden">
                      <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${soldPercent}%` }} />
                    </div>
                  </div>
                </div>

                <div className="bg-slate-50/50 dark:bg-slate-950/20 border-t border-slate-100 dark:border-slate-850 p-4 flex items-center justify-between gap-4">
                  <div className="text-slate-900 dark:text-slate-100 font-bold text-sm">
                    ₹{lottery.ticketPrice} <span className="text-[10px] font-normal text-slate-400">/ ticket</span>
                  </div>
                  <button 
                    onClick={() => onSelect(lottery)}
                    disabled={lottery.status === 'inactive'}
                    className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-200 disabled:text-slate-400 text-white font-bold rounded-lg text-xs transition-colors flex items-center gap-1 cursor-pointer disabled:cursor-not-allowed"
                  >
                    Buy Draw
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
