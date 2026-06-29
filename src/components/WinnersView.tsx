import React, { useState } from 'react';
import { Search, Trophy, Sparkles, Calendar, Ticket } from 'lucide-react';
import { Winner } from '../db';

interface WinnersViewProps {
  winners: Winner[];
}

export const WinnersView: React.FC<WinnersViewProps> = ({ winners }) => {
  const [search, setSearch] = useState<string>('');

  const filtered = winners.filter((w) => {
    return w.winnerName.toLowerCase().includes(search.toLowerCase()) ||
           w.lotteryName.toLowerCase().includes(search.toLowerCase());
  });

  // Helper to format date beautifully
  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  return (
    <div className="flex-1 container max-w-6xl mx-auto px-1 sm:px-4 py-8 animate-fade-up text-center space-y-8">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5 max-w-6xl mx-auto">
        <div className="text-center md:text-left space-y-1.5">
          <span className="bg-indigo-100 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-400 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider inline-block font-sans">
            🏆 Champions board
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">Winners Hall of Fame</h1>
          <p className="text-xs text-slate-500">Real winners, verified draw slips, transparent prize payouts.</p>
        </div>

        {/* Winners search query */}
        <div className="relative w-full sm:max-w-xs shrink-0 text-left">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search winners or lotteries..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full text-xs h-10 pl-9 pr-4 border border-slate-200 dark:border-slate-800 rounded-lg bg-white dark:bg-slate-900 focus:outline-none focus:border-indigo-500"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-20 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl bg-white dark:bg-slate-900">
          <Sparkles className="w-12 h-12 text-slate-300 mx-auto mb-4" />
          <h3 className="font-bold text-slate-900 dark:text-white text-base">No Winners Found</h3>
          <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">Try using a different keyword or check back on upcoming draw dates.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((winner, idx) => {
            const initials = winner.winnerName.split(' ').map((n) => n[0]).join('').substring(0, 2);
            
            // Choose distinct soft backgrounds for avatars
            const avColors = [
              'bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300',
              'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300',
              'bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300',
              'bg-purple-100 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300',
            ];
            const avClass = avColors[idx % avColors.length];

            return (
              <div 
                key={winner.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all flex items-start gap-4"
              >
                {/* Winner initials badge or image */}
                {winner.winnerImage ? (
                  <img 
                    src={winner.winnerImage} 
                    alt={winner.winnerName}
                    referrerPolicy="no-referrer"
                    className="w-12 h-12 rounded-full object-cover shrink-0 border border-slate-200 dark:border-slate-800"
                  />
                ) : (
                  <div className={`w-12 h-12 rounded-full font-black text-sm shrink-0 flex items-center justify-center ${avClass}`}>
                    {initials || 'W'}
                  </div>
                )}

                <div className="flex-1 min-w-0 space-y-2">
                  <div>
                    <h3 className="text-sm font-black text-slate-900 dark:text-white truncate leading-tight">
                      {winner.winnerName}
                    </h3>
                    <span className="text-[10px] text-slate-400 block mt-0.5">{winner.lotteryName}</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 bg-slate-50 dark:bg-slate-950 p-2.5 rounded-lg border border-slate-100 dark:border-slate-850">
                    <div>
                      <div className="text-[8px] text-slate-400 font-bold uppercase tracking-wider">Masked Slip</div>
                      <span className="text-xs font-mono font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1">
                        <Ticket className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                        {winner.ticketNumber}
                      </span>
                    </div>
                    <div>
                      <div className="text-[8px] text-slate-400 font-bold uppercase tracking-wider">Draw Date</div>
                      <span className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1 truncate">
                        <Calendar className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        {formatDate(winner.winningDate)}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Prize Cash</span>
                    <span className="text-sm font-black text-yellow-500 flex items-center gap-1">
                      <Trophy className="w-4 h-4" />
                      {winner.prizeAmount}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
