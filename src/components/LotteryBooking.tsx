import React, { useState, useEffect } from 'react';
import { Lottery } from '../db';
import { Countdown } from './Countdown';
import { Search, ChevronDown, Check, Zap, AlertTriangle, ShieldCheck, Ticket, Trash } from 'lucide-react';

interface LotteryBookingProps {
  lottery: Lottery;
  onProceedToCart: (series: string, selectedNumbers: string[], drawDate: string) => void;
}

export const LotteryBooking: React.FC<LotteryBookingProps> = ({ lottery, onProceedToCart }) => {
  const [selectedSeries, setSelectedSeries] = useState<string>(lottery.series[0] || '5');
  const [selectedNumbers, setSelectedNumbers] = useState<string[]>([]);
  const [searchQuery, setSearchTerm] = useState('');
  const [bookingDrawDate, setBookingDrawDate] = useState<string>(lottery.drawDate);
  
  // Future dates list (Add Another Draw accordion)
  const futureDrawDates = [
    lottery.drawDate,
    new Date(new Date(lottery.drawDate).getTime() + 86400000).toISOString().split('T')[0],
    new Date(new Date(lottery.drawDate).getTime() + 86400000 * 2).toISOString().split('T')[0],
  ];

  // Static list of ticket numbers (generate dynamically for series and dates so they are simulated but stable)
  const [ticketList, setTicketList] = useState<{ num: string; status: 'available' | 'sold' }[]>([]);

  useEffect(() => {
    // Generate simulated stable ticket numbers based on series & date hash
    const seed = selectedSeries.charCodeAt(0) + bookingDrawDate.split('-').reduce((acc, c) => acc + c.charCodeAt(0), 0);
    const list = Array.from({ length: 48 }, (_, i) => {
      const numValue = (seed * 7 + i * 17) % 90000 + 10000;
      return {
        num: numValue.toString(),
        // Stabilize statuses (e.g. multiples of 4 are pre-sold)
        status: numValue % 4 === 0 ? 'sold' as const : 'available' as const
      };
    });
    setTicketList(list);
    setSelectedNumbers([]); // reset on series or date switch
  }, [selectedSeries, bookingDrawDate]);

  // Handle ticket select/deselect
  const handleToggleNumber = (num: string) => {
    if (selectedNumbers.includes(num)) {
      setSelectedNumbers(prev => prev.filter(n => n !== num));
    } else {
      if (selectedNumbers.length >= 10) {
        alert("You can select up to 10 tickets per transaction.");
        return;
      }
      setSelectedNumbers(prev => [...prev, num]);
    }
  };

  // Quick select 5 random tickets
  const handleQuickSelectFive = () => {
    const available = ticketList.filter(t => t.status === 'available').map(t => t.num);
    // Shuffle and pick 5
    const shuffled = [...available].sort(() => 0.5 - Math.random());
    setSelectedNumbers(shuffled.slice(0, 5));
  };

  const handleClearSelection = () => {
    setSelectedNumbers([]);
  };

  // Filters for searchQuery
  const filteredTickets = ticketList.filter(t => t.num.includes(searchQuery));

  const totalTicketPrice = selectedNumbers.length * lottery.ticketPrice;
  const platformFee = selectedNumbers.length * 2; // Simulated small platform fee
  const platformGst = Math.round(platformFee * 0.18);
  const orderTotal = totalTicketPrice + platformFee + platformGst;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* LEFT SIDE: Selection Panel */}
      <div className="lg:col-span-8 space-y-6">
        {/* Draw details banner */}
        <div className="relative overflow-hidden bg-brand-navy text-white p-6 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-md border border-brand-navy-medium/30">
          <div className="space-y-1.5 z-10">
            <span className="text-[10px] uppercase font-bold tracking-wider text-brand-gold bg-white/10 px-3 py-1 rounded-full border border-white/5">
              Secure Ticketing Page
            </span>
            <h3 className="text-2xl font-display font-extrabold tracking-tight">{lottery.name}</h3>
            <p className="text-slate-300 text-xs">Draw Date: {bookingDrawDate} · Time: {lottery.salesCloseTime} IST · Govt. Authorised</p>
          </div>
          <div className="z-10 bg-black/20 p-3 rounded-xl border border-white/5">
            <span className="text-[10px] uppercase font-bold tracking-widest text-slate-300 block mb-1">Draw Closes In</span>
            <Countdown drawDate={lottery.drawDate} closeTime={lottery.salesCloseTime} />
          </div>
        </div>

        {/* Series Selection */}
        <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm space-y-3.5">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h4 className="font-display font-extrabold text-slate-900 text-sm">
              1. Select Series
            </h4>
            <span className="text-xs text-slate-400 font-bold">Series represents ticket grouping</span>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {lottery.series.map(s => (
              <button
                key={s}
                onClick={() => setSelectedSeries(s)}
                className={`min-w-[64px] py-2.5 px-4 font-extrabold text-sm rounded-xl transition-all border ${
                  selectedSeries === s
                    ? 'bg-brand-navy border-brand-navy text-brand-gold shadow-md shadow-brand-navy/15 scale-105'
                    : 'border-slate-200 text-slate-600 hover:border-slate-300 bg-white'
                }`}
              >
                Series {s}
              </button>
            ))}
          </div>
        </div>

        {/* Ticket Grid */}
        <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
            <h4 className="font-display font-extrabold text-slate-900 text-sm">
              2. Choose Ticket Numbers ({selectedNumbers.length} selected)
            </h4>

            {/* Quick Actions & Search */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Find ticket number..."
                  value={searchQuery}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-8.5 pr-4 py-1.5 border border-slate-200 rounded-lg text-xs w-36 focus:outline-none focus:border-brand-blue"
                />
              </div>

              <button
                onClick={handleQuickSelectFive}
                className="flex items-center gap-1 bg-brand-gold hover:bg-brand-gold-dark text-slate-900 text-xs font-bold py-1.5 px-3 rounded-lg transition-all"
              >
                <Zap className="w-3.5 h-3.5" /> Quick Pick (5)
              </button>

              <button
                onClick={handleClearSelection}
                className="border border-slate-200 hover:bg-slate-50 text-slate-600 text-xs font-bold py-1.5 px-3 rounded-lg transition-all"
              >
                Clear
              </button>
            </div>
          </div>

          {/* Actual grid */}
          <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2.5">
            {filteredTickets.map(ticket => {
              const isSelected = selectedNumbers.includes(ticket.num);
              const isSold = ticket.status === 'sold';
              
              return (
                <button
                  key={ticket.num}
                  onClick={() => !isSold && handleToggleNumber(ticket.num)}
                  disabled={isSold}
                  className={`py-3 rounded-xl border text-xs font-bold font-mono transition-all text-center relative ${
                    isSold
                      ? 'bg-slate-100 border-slate-200 text-slate-300 cursor-not-allowed line-through'
                      : isSelected
                      ? 'bg-brand-blue border-brand-blue text-white shadow-md scale-105 font-black'
                      : 'bg-white border-slate-200 text-slate-700 hover:border-brand-blue hover:bg-brand-blue/5'
                  }`}
                >
                  {ticket.num}
                  {isSelected && (
                    <span className="absolute -top-1 -right-1 bg-brand-gold text-slate-900 rounded-full p-0.5" style={{ fontSize: '6px' }}>
                      <Check className="w-2 h-2" />
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="flex gap-4 text-xs font-bold text-slate-400 mt-4 pt-3 border-t border-slate-50">
            <span className="flex items-center gap-1.5"><span className="w-3.5 h-3.5 rounded-md border border-slate-200 bg-white inline-block"></span>Available</span>
            <span className="flex items-center gap-1.5"><span className="w-3.5 h-3.5 rounded-md bg-brand-blue inline-block"></span>Selected</span>
            <span className="flex items-center gap-1.5"><span className="w-3.5 h-3.5 rounded-md bg-slate-100 border border-slate-200 inline-block"></span>Sold Out</span>
          </div>
        </div>

        {/* Future Draw Dates Accordion */}
        <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm space-y-3">
          <div className="border-b border-slate-100 pb-3">
            <h4 className="font-display font-extrabold text-slate-900 text-sm">
              3. Future Draw Option
            </h4>
            <span className="text-xs text-slate-400">Pre-book your tickets for upcoming draws</span>
          </div>

          <div className="flex flex-col gap-2">
            {futureDrawDates.map((date, idx) => (
              <button
                key={date}
                onClick={() => setBookingDrawDate(date)}
                className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-center justify-between ${
                  bookingDrawDate === date
                    ? 'border-brand-blue bg-brand-blue/5 text-brand-blue font-bold'
                    : 'border-slate-100 hover:bg-slate-50 text-slate-600 bg-white'
                }`}
              >
                <div>
                  <span className="text-sm block">
                    {idx === 0 ? 'Today\'s Scheduled Draw' : `Draw Date Option ${idx}`}
                  </span>
                  <span className="text-xs font-mono font-bold text-slate-400 block mt-0.5">
                    Draw Date: {date}
                  </span>
                </div>
                {bookingDrawDate === date && <Check className="w-5 h-5 text-brand-blue" />}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* RIGHT SIDE: Sticky Order Summary */}
      <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
        <div className="bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-sm">
          <div className="p-5 border-b border-slate-100">
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block">Live Summary</span>
            <h4 className="font-extrabold text-slate-950 text-base">Booking Checkout Receipt</h4>
          </div>

          {selectedNumbers.length === 0 ? (
            <div className="p-8 text-center space-y-2">
              <Ticket className="w-10 h-10 text-slate-300 mx-auto animate-bounce" />
              <p className="font-bold text-sm text-slate-500">Selection Is Empty</p>
              <p className="text-xs text-slate-400">Tap available numbers in the left board to calculate price summary.</p>
            </div>
          ) : (
            <div className="divide-y divide-slate-50">
              <div className="p-5 space-y-3.5 text-sm">
                <div className="flex justify-between items-center text-slate-600">
                  <span>Selected Series</span>
                  <span className="font-bold text-slate-950">Series {selectedSeries}</span>
                </div>
                <div className="flex justify-between items-center text-slate-600">
                  <span>Target Draw</span>
                  <span className="font-semibold text-slate-800 font-mono text-xs">{bookingDrawDate}</span>
                </div>
                <div className="flex justify-between items-start text-slate-600">
                  <span>Selected Tickets</span>
                  <div className="flex flex-wrap gap-1 max-w-[140px] justify-end">
                    {selectedNumbers.map(n => (
                      <span key={n} className="bg-brand-blue/5 text-brand-navy font-bold font-mono px-1.5 py-0.5 rounded text-[11px]">
                        {selectedSeries}-{n}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Price Calculation */}
              <div className="p-5 space-y-2.5 text-xs text-slate-500">
                <div className="flex justify-between items-center">
                  <span>Tickets subtotal ({selectedNumbers.length} × ₹{lottery.ticketPrice})</span>
                  <span className="font-bold text-slate-800">₹{totalTicketPrice}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Merchant Processing Fee</span>
                  <span className="font-bold text-slate-800">₹{platformFee}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>SGST + CGST (18%)</span>
                  <span className="font-bold text-slate-800">₹{platformGst}</span>
                </div>

                <div className="flex justify-between items-center border-t border-slate-100 pt-3 text-sm font-bold text-slate-900">
                  <span className="font-extrabold font-display">Grand Total (Tax Included)</span>
                  <span className="text-xl font-black text-brand-gold-dark">₹{orderTotal}</span>
                </div>
              </div>

              {/* Continue button */}
              <div className="p-5">
                <button
                  onClick={() => onProceedToCart(selectedSeries, selectedNumbers, bookingDrawDate)}
                  className="w-full bg-brand-blue hover:bg-brand-blue-h text-white font-bold py-3.5 px-6 rounded-xl transition-all shadow-md hover:shadow-brand-blue/15 hover:-translate-y-0.5 active:translate-y-0"
                >
                  Proceed to Checkout Receipt
                </button>
                <div className="text-[10px] text-slate-400 font-medium text-center mt-2.5 leading-relaxed">
                  ✓ Bank-grade transaction privacy policy is active. Ticket receipt serves as government legal proof.
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Policy Shield info */}
        <div className="bg-slate-50 border border-slate-100 p-4 rounded-2xl flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-brand-green mt-0.5 flex-shrink-0" />
          <div className="space-y-0.5">
            <h5 className="font-bold text-slate-900 text-xs">Official Draw Regulation</h5>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              Licensed and regulated strictly under the Lotteries (Regulation) Act, 1998. Draw calculations audited independently.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
