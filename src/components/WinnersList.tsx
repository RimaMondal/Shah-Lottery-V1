import React, { useState } from 'react';
import { Winner } from '../db';
import { Award, Calendar, Search, MapPin, Trophy } from 'lucide-react';

interface WinnersListProps {
  winners: Winner[];
}

export const WinnersList: React.FC<WinnersListProps> = ({ winners }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // Filter winners based on search term
  const filteredWinners = winners.filter(w => 
    w.winnerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    w.lotteryName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    w.ticketNumber.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Pagination
  const totalPages = Math.ceil(filteredWinners.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedWinners = filteredWinners.slice(startIndex, startIndex + itemsPerPage);

  const getWinnerBadgeColor = (prizeAmount: string) => {
    if (prizeAmount.includes('1,00,00,000')) return 'bg-amber-100 text-amber-800 border-amber-200';
    if (prizeAmount.includes('25,00,000')) return 'bg-cyan-100 text-cyan-800 border-cyan-200';
    return 'bg-slate-100 text-slate-800 border-slate-200';
  };

  const getWinnerInitials = (name: string) => {
    return name.split(' ').map(part => part[0]).join('').substring(0, 2).toUpperCase();
  };

  return (
    <div className="space-y-6">
      {/* Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h3 className="text-xl font-display font-extrabold text-slate-900">
            Recent Draw Winners
          </h3>
          <p className="text-sm text-slate-500">
            All winning ticket numbers are certified and uploaded live.
          </p>
        </div>

        <div className="relative max-w-sm w-full">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
          <input
            type="text"
            placeholder="Search by winner name, lottery, ticket..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1); // Reset page on filter
            }}
            className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue/10 focus:border-brand-blue transition-all"
          />
        </div>
      </div>

      {filteredWinners.length === 0 ? (
        <div className="text-center py-16 bg-white border border-slate-100 rounded-2xl">
          <Award className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <p className="text-slate-500 font-medium">No winners found matching "{searchTerm}"</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {paginatedWinners.map((w, index) => (
              <div
                key={w.id || index}
                className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div className="space-y-4">
                  {/* Top Row with Initials */}
                  <div className="flex items-center gap-3">
                    {w.winnerImage ? (
                      <img 
                        src={w.winnerImage} 
                        alt={w.winnerName}
                        referrerPolicy="no-referrer"
                        className="w-11 h-11 rounded-full object-cover shrink-0 border border-slate-100"
                      />
                    ) : (
                      <div className="w-11 h-11 rounded-full bg-brand-blue/10 flex items-center justify-center font-bold text-brand-blue text-sm border border-brand-blue/5 shrink-0">
                        {getWinnerInitials(w.winnerName)}
                      </div>
                    )}
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm leading-snug">
                        {w.winnerName}
                      </h4>
                      <div className="flex items-center gap-1 text-[11px] text-slate-500">
                        <MapPin className="w-3 h-3 text-slate-400" />
                        <span>Verified Winner</span>
                      </div>
                    </div>
                  </div>

                  {/* Prize Tier */}
                  <div className="bg-brand-gold/5 border border-brand-gold/15 rounded-xl p-3 text-center">
                    <span className="text-[10px] uppercase font-bold text-slate-500 block leading-tight">
                      Prize Won
                    </span>
                    <span className="text-xl font-black text-brand-gold-dark tracking-tight block">
                      {w.prizeAmount}
                    </span>
                  </div>

                  {/* Lottery Meta */}
                  <div className="space-y-1.5 text-xs text-slate-600">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400 font-medium">Lottery:</span>
                      <span className="font-semibold text-slate-900">{w.lotteryName}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400 font-medium">Draw Date:</span>
                      <span className="font-semibold text-slate-900 flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {w.winningDate}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400 font-medium">Ticket:</span>
                      <span className="font-mono bg-slate-50 px-2 py-0.5 rounded border border-slate-100 text-brand-navy font-bold">
                        {w.ticketNumber}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-slate-100 flex items-center gap-1.5 text-[11px] font-bold text-brand-green">
                  <Trophy className="w-3.5 h-3.5" />
                  <span>Officially Verified & Certified</span>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-8 pt-4 border-t border-slate-100">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
                className="px-3.5 py-1.5 text-xs font-semibold border border-slate-200 rounded-lg hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                Previous
              </button>
              <div className="text-xs font-bold text-slate-500">
                Page {currentPage} of {totalPages}
              </div>
              <button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
                className="px-3.5 py-1.5 text-xs font-semibold border border-slate-200 rounded-lg hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};
