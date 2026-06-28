import React, { useState, useEffect } from 'react';
import { Search, Calendar, Ticket, Check, RefreshCw } from 'lucide-react';
import { Lottery } from '../db';
import { translations } from '../translations';

interface BookingViewProps {
  lottery: Lottery;
  activeSeries: string;
  onChangeSeries: (series: string) => void;
  activeDrawDate: string;
  onChangeDrawDate: (date: string) => void;
  tickets: { number: string; available: boolean }[];
  selectedTickets: string[];
  onToggleTicket: (num: string, available: boolean) => void;
  onQuickPick: () => void;
  onClear: () => void;
  onProceed: () => void;
  lang: 'en' | 'mr';
}

export const BookingView: React.FC<BookingViewProps> = ({
  lottery,
  activeSeries,
  onChangeSeries,
  activeDrawDate,
  onChangeDrawDate,
  tickets,
  selectedTickets,
  onToggleTicket,
  onClear,
  onProceed,
  lang
}) => {
  const t = translations[lang] || translations.en;
  const [ticketSearch, setTicketSearch] = useState<string>('');
  const [bunchSize, setBunchSize] = useState<'1' | '5'>('5');
  const [drawDates, setDrawDates] = useState<string[]>([]);
  const [loadingDates, setLoadingDates] = useState<boolean>(true);

  // Simulate calling the backend API to fetch draw dates based on current lottery draw date
  useEffect(() => {
    setLoadingDates(true);
    const fetchDrawDates = async () => {
      // Simulate real API latency
      await new Promise((resolve) => setTimeout(resolve, 300));
      
      // Let's generate a list of 5 mandatory draw dates from backend
      const baseTime = new Date(lottery.drawDate).getTime();
      const dates = [
        lottery.drawDate,
        new Date(baseTime + 86400000 * 1).toISOString().substring(0, 10),
        new Date(baseTime + 86400000 * 2).toISOString().substring(0, 10),
        new Date(baseTime + 86400000 * 3).toISOString().substring(0, 10),
        new Date(baseTime + 86400000 * 4).toISOString().substring(0, 10),
      ];
      setDrawDates(dates);
      setLoadingDates(false);

      // Set the first date as the default active draw date if not already selected
      if (!activeDrawDate || !dates.includes(activeDrawDate)) {
        onChangeDrawDate(dates[0]);
      }
    };

    fetchDrawDates();
  }, [lottery.drawDate]);

  // Format helper to display custom lottery serial formats such as 55-59/5012
  const formatTicketLabel = (num: string) => {
    const serial = num.substring(num.length - 4); // get last 4 digits
    if (bunchSize === '5') {
      const code = parseInt(num) % 10;
      if (code < 3) return `50-54/${serial}`;
      if (code < 6) return `55-59/${serial}`;
      if (code < 8) return `60-64/${serial}`;
      return `65-69/${serial}`;
    } else {
      const code = parseInt(num) % 10;
      if (code < 3) return `50/${serial}`;
      if (code < 6) return `55/${serial}`;
      if (code < 8) return `60/${serial}`;
      return `65/${serial}`;
    }
  };

  // Local handler for Lucky Pick (ADD LP)
  const handleLocalQuickPick = () => {
    const availableTickets = tickets.filter(
      (t) => t.available && !selectedTickets.includes(formatTicketLabel(t.number))
    );
    if (availableTickets.length < 5) {
      alert(lang === 'mr' ? 'पुरेशी तिकिटे उपलब्ध नाहीत' : 'Not enough tickets available');
      return;
    }
    const temp = [...availableTickets];
    for (let i = 0; i < 5; i++) {
      const idx = Math.floor(Math.random() * temp.length);
      const chosen = temp.splice(idx, 1)[0];
      onToggleTicket(formatTicketLabel(chosen.number), true);
    }
  };

  // Pricing calculations
  const subtotal = selectedTickets.length * lottery.ticketPrice;
  const platformFee = selectedTickets.length * 5; // ₹5 platform fee per ticket
  const gst = Math.round(platformFee * 0.18); // 18% GST on platform fee
  const grandTotal = subtotal + platformFee + gst;

  // Filter ticket grid by search query AND HIDE SOLD OUT TICKETS (only available = true)
  const filteredTickets = tickets.filter(
    (t) => t.available && formatTicketLabel(t.number).toLowerCase().includes(ticketSearch.toLowerCase())
  );

  // Helper to format date beautifully
  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  return (
    <div className="flex-1 container max-w-6xl mx-auto py-8 px-4 animate-fade-up text-center">
      
      {/* Centered Heading */}
      <div className="max-w-3xl mx-auto space-y-2 mb-8">
        <span className="bg-indigo-100 text-indigo-700 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider inline-block">
          🎫 {lang === 'mr' ? 'तिकीट आरक्षण प्रणाली' : 'TICKET RESERVATION'}
        </span>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 leading-tight">
          {lottery.name}
        </h1>
        <p className="text-xs text-slate-500">
          {lang === 'mr' 
            ? 'अधिकृत सरकारी सोडत. १ ले बक्षीस: ' 
            : 'Government-authorized live draw. 1st Prize: '}
          <span className="text-emerald-600 font-extrabold">{lottery.firstPrize}</span>
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start text-left">
        
        {/* Left Side: Booking Selection Controls */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* STEP 1: Mandatory Draw Date Selector (from backend API) */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-sm">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <Calendar className="w-5 h-5 text-indigo-600" />
              <h2 className="text-sm font-extrabold text-slate-800 uppercase tracking-wider">
                {t.selectDrawDate}
              </h2>
            </div>

            {loadingDates ? (
              <div className="flex items-center justify-center py-6 gap-2">
                <RefreshCw className="w-4 h-4 text-indigo-600 animate-spin" />
                <span className="text-xs text-slate-400">Loading draw dates from backend...</span>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {drawDates.map((date) => {
                  const isSelected = activeDrawDate === date;
                  return (
                    <button
                      key={date}
                      onClick={() => {
                        onChangeDrawDate(date);
                        onClear();
                      }}
                      className={`p-3.5 rounded-xl border text-xs font-bold text-left transition-all cursor-pointer flex items-center justify-between ${
                        isSelected
                          ? 'bg-indigo-600 border-indigo-600 text-white shadow-md shadow-indigo-600/10'
                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      <div>
                        <div className="font-bold">{formatDate(date)}</div>
                        <span className={`text-[9px] block mt-0.5 ${isSelected ? 'text-indigo-200' : 'text-slate-400'}`}>
                          {date === lottery.drawDate 
                            ? (lang === 'mr' ? 'आजचा मुख्य ड्रॉ' : 'Current Main Draw') 
                            : (lang === 'mr' ? 'पुढील सोडत' : 'Next Bumper Draw')}
                        </span>
                      </div>
                      {isSelected && <Check className="w-4 h-4 text-white" />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* STEP 2: Bunch Selection */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-sm">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <Ticket className="w-5 h-5 text-indigo-600" />
              <h2 className="text-sm font-extrabold text-slate-800 uppercase tracking-wider">
                {t.selectBunch}
              </h2>
            </div>
            <div className="flex gap-3">
              {['1', '5'].map((size) => (
                <button
                  key={size}
                  onClick={() => {
                    setBunchSize(size as '1' | '5');
                    onClear();
                  }}
                  className={`px-6 py-3.5 rounded-xl text-xs font-extrabold flex items-center gap-2 border transition-all cursor-pointer ${
                    bunchSize === size
                      ? 'bg-indigo-600 border-indigo-600 text-white shadow-md shadow-indigo-600/10'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300'
                  }`}
                >
                  <span className="text-sm font-black">{size}</span>
                  <span>{lang === 'mr' ? 'मालिका' : 'Series'}</span>
                </button>
              ))}
            </div>
          </div>

          {/* STEP 3: Grid Selection Actions Search, Quick, Clear */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder={t.searchTicket}
                  value={ticketSearch}
                  onChange={(e) => setTicketSearch(e.target.value)}
                  className="w-full text-xs h-10 pl-9 pr-4 border border-slate-200 rounded-lg bg-slate-50 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={handleLocalQuickPick}
                  className="px-4 py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-600 font-bold rounded-lg text-xs transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  {t.quickPick}
                </button>
                <button
                  onClick={onClear}
                  className="px-4 py-2 border border-slate-200 text-slate-500 hover:text-rose-500 font-bold rounded-lg text-xs transition-colors cursor-pointer"
                >
                  {t.clearSelection}
                </button>
              </div>
            </div>

            {/* Ticket Legend */}
            <div className="flex gap-4 text-xs font-bold text-slate-500 border-t border-slate-100 pt-3">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-white border border-slate-200" />
                {t.available}
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-indigo-600" />
                {t.selected}
              </div>
            </div>

            {/* Core Ticket Grid (HIDE SOLD OUT TICKETS) */}
            {filteredTickets.length === 0 ? (
              <div className="text-center py-10 text-slate-400">
                <Ticket className="w-8 h-8 mx-auto text-slate-300 mb-2" />
                <p className="text-xs font-semibold">{lang === 'mr' ? 'कोणतीही तिकिटे आढळली नाहीत' : 'No available tickets match search query.'}</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
                {filteredTickets.map((ticket) => {
                  const label = formatTicketLabel(ticket.number);
                  const isSelected = selectedTickets.includes(label);
                  return (
                    <button
                      key={ticket.number}
                      onClick={() => onToggleTicket(label, ticket.available)}
                      className={`h-12 rounded-lg text-xs font-extrabold border transition-all flex items-center justify-center cursor-pointer px-2 ${
                        isSelected
                          ? 'bg-indigo-600 border-indigo-600 text-white font-black scale-[1.03] shadow-md shadow-indigo-600/10'
                          : 'border-slate-200 bg-white hover:border-indigo-400 text-slate-800 hover:scale-[1.02]'
                      }`}
                    >
                      <span className="font-mono">{label}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Right Side Sticky Live Order Summary */}
        <div className="lg:col-span-4 lg:sticky lg:top-24">
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm space-y-6">
            <div className="p-5 border-b border-slate-150 bg-slate-50/50">
              <h3 className="text-xs font-bold uppercase text-slate-500 tracking-wider">
                {lang === 'mr' ? 'थेट ऑर्डर सारांश' : 'Live Order Summary'}
              </h3>
              <h4 className="text-sm font-black text-slate-950 mt-1">{lottery.name}</h4>
            </div>

            {selectedTickets.length === 0 ? (
              <div className="p-8 text-center text-slate-400 space-y-2">
                <Ticket className="w-8 h-8 text-slate-300 mx-auto" />
                <div className="text-xs font-bold">{lang === 'mr' ? 'निवडलेले नाही' : 'No Ticket Selected'}</div>
                <p className="text-[11px] leading-relaxed text-slate-500">
                  {lang === 'mr' 
                    ? 'कृपया उपलब्ध तिकीट क्रमांक निवडा.' 
                    : 'Select series prefix and click available numbers from the grid to configure your order.'}
                </p>
              </div>
            ) : (
              <div className="px-5 space-y-4">
                <div className="space-y-2 text-xs border-b border-slate-100 pb-4">
                  <div className="flex justify-between">
                    <span className="text-slate-500 font-medium">{t.drawDate}:</span>
                    <span className="text-slate-800 font-bold">{formatDate(activeDrawDate)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 font-medium">{lang === 'mr' ? 'निवडलेला बंच:' : 'Selected Bunch:'}</span>
                    <span className="text-slate-800 font-black text-indigo-600">{bunchSize} Series</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 font-medium">{lang === 'mr' ? 'प्रमाण:' : 'Quantity:'}</span>
                    <span className="text-slate-800 font-bold">
                      {selectedTickets.length} {lang === 'mr' ? 'तिकीट' : `ticket${selectedTickets.length > 1 ? 's' : ''}`}
                    </span>
                  </div>
                </div>

                {/* Number Chips */}
                <div className="space-y-1.5">
                  <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{t.yourTicketNumbers}</div>
                  <div className="flex flex-wrap gap-1.5 max-h-32 overflow-y-auto pr-1">
                    {selectedTickets.map((num) => (
                      <span 
                        key={num}
                        className="bg-indigo-50 border border-indigo-100 rounded-md px-2 py-1 text-xs font-bold text-indigo-700 font-mono"
                      >
                        {num}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Price Matrix breakdown */}
                <div className="space-y-2 text-xs bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <div className="flex justify-between text-slate-500">
                    <span>{t.subtotal}:</span>
                    <span>₹{subtotal}</span>
                  </div>
                  <div className="flex justify-between text-slate-500">
                    <span>{t.platformFee}:</span>
                    <span>₹{platformFee}</span>
                  </div>
                  <div className="flex justify-between text-slate-500">
                    <span>{t.gst}:</span>
                    <span>₹{gst}</span>
                  </div>
                  <div className="border-t border-slate-250 pt-2 flex justify-between font-bold text-slate-800 text-sm">
                    <span>{t.total}:</span>
                    <span className="text-indigo-600 text-lg font-black">₹{grandTotal}</span>
                  </div>
                </div>
              </div>
            )}

            <div className="p-5 border-t border-slate-150 bg-slate-50/50">
              <button
                disabled={selectedTickets.length === 0}
                onClick={onProceed}
                className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-200 disabled:text-slate-400 text-white font-bold rounded-xl text-xs transition-all shadow-md shadow-indigo-600/10 flex items-center justify-center gap-1.5 cursor-pointer disabled:cursor-not-allowed disabled:shadow-none"
              >
                {t.addToCart}
              </button>
              <div className="text-[10px] text-slate-400 text-center mt-2.5">🔒 {lang === 'mr' ? 'सुरक्षित व्यवहार आणि चेकआउट' : 'Verified SECURE transactional checkout'}</div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
