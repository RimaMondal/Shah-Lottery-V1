import React, { useState } from 'react';
import { Result } from '../db';
import { Calendar, Download, ZoomIn, ZoomOut, ChevronLeft, ChevronRight, Eye, RefreshCw } from 'lucide-react';

interface PastResultsProps {
  results: Result[];
}

export const PastResults: React.FC<PastResultsProps> = ({ results }) => {
  const [selectedResult, setSelectedResult] = useState<Result | null>(results[0] || null);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [selectedDate, setSelectedResultDate] = useState<string>('');

  // Handle previous/next buttons
  const currentIndex = selectedResult ? results.findIndex(r => r.id === selectedResult.id) : -1;

  const handlePrev = () => {
    if (currentIndex > 0) {
      setSelectedResult(results[currentIndex - 1]);
      setZoomLevel(1);
    }
  };

  const handleNext = () => {
    if (currentIndex < results.length - 1) {
      setSelectedResult(results[currentIndex + 1]);
      setZoomLevel(1);
    }
  };

  // Zoom options
  const zoomIn = () => setZoomLevel(prev => Math.min(prev + 0.25, 2.5));
  const zoomOut = () => setZoomLevel(prev => Math.max(prev - 0.25, 0.75));

  // Simulating image download
  const handleDownload = (imageUrl: string, filename: string) => {
    // Open image in a new window or trigger simulated notification
    window.open(imageUrl, '_blank');
  };

  // Date filters (last 3 months)
  const lastThreeMonths = Array.from({ length: 90 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - i);
    return d.toISOString().split('T')[0];
  });

  const handleDateChange = (date: string) => {
    setSelectedResultDate(date);
    const resultOnDate = results.find(r => r.drawDate === date);
    if (resultOnDate) {
      setSelectedResult(resultOnDate);
    } else {
      setSelectedResult(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-5">
        <div>
          <h3 className="text-xl font-display font-extrabold text-slate-900">
            Draw Results Image Gallery
          </h3>
          <p className="text-sm text-slate-500">
            Select draw date or browse recent uploaded government certificates.
          </p>
        </div>

        {/* Date Selector */}
        <div className="flex items-center gap-3">
          <Calendar className="w-5 h-5 text-slate-400" />
          <select
            value={selectedDate}
            onChange={(e) => handleDateChange(e.target.value)}
            className="border border-slate-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue/15 focus:border-brand-blue bg-white font-medium"
          >
            <option value="">Choose Draw Date</option>
            {lastThreeMonths.map(d => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
        </div>
      </div>

      {selectedResult ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main image viewer */}
          <div className="lg:col-span-8 space-y-4">
            <div className="relative border border-slate-100 bg-slate-900 rounded-2xl overflow-hidden aspect-[4/3] flex items-center justify-center group shadow-sm">
              <div
                className="transition-transform duration-200 flex items-center justify-center p-4 max-h-full max-w-full"
                style={{ transform: `scale(${zoomLevel})` }}
              >
                <img
                  src={selectedResult.imageUrl}
                  alt={`Result of ${selectedResult.lotteryName}`}
                  className="rounded-lg object-contain max-h-[400px] w-auto border border-white/10"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Viewer Tools */}
              <div className="absolute top-4 right-4 flex items-center gap-2 bg-slate-950/80 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10 shadow-lg text-white">
                <button
                  onClick={zoomOut}
                  disabled={zoomLevel <= 0.75}
                  className="p-1 hover:text-brand-gold disabled:opacity-40 transition-colors"
                  title="Zoom Out"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <span className="text-xs font-mono font-bold select-none min-w-[36px] text-center">
                  {Math.round(zoomLevel * 100)}%
                </span>
                <button
                  onClick={zoomIn}
                  disabled={zoomLevel >= 2.5}
                  className="p-1 hover:text-brand-gold disabled:opacity-40 transition-colors"
                  title="Zoom In"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
              </div>

              {/* Bottom Carousel Controls overlay */}
              <div className="absolute inset-x-0 bottom-4 flex items-center justify-between px-6 pointer-events-none">
                <button
                  onClick={handlePrev}
                  disabled={currentIndex === 0}
                  className="p-2.5 rounded-full bg-slate-950/80 border border-white/10 hover:bg-slate-900 text-white shadow-lg pointer-events-auto disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={handleNext}
                  disabled={currentIndex === results.length - 1}
                  className="p-2.5 rounded-full bg-slate-950/80 border border-white/10 hover:bg-slate-900 text-white shadow-lg pointer-events-auto disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Actions Panel below Image */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-50 border border-slate-100 rounded-xl p-4">
              <div className="flex items-center gap-2">
                <span className="flex h-2.5 w-2.5 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-green opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand-green"></span>
                </span>
                <span className="text-xs font-bold text-slate-600">Official Draw Certificate</span>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => handleDownload(selectedResult.imageUrl, `Result-${selectedResult.lotteryName}-${selectedResult.drawDate}`)}
                  className="flex items-center gap-2 bg-brand-navy hover:bg-brand-navy-dark text-white px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-sm"
                >
                  <Download className="w-4 h-4" />
                  Download Image
                </button>
                <button
                  onClick={() => window.open(selectedResult.imageUrl, '_blank')}
                  className="flex items-center gap-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-sm"
                >
                  <Eye className="w-4 h-4" />
                  View Original
                </button>
              </div>
            </div>
          </div>

          {/* Result info details sidebar */}
          <div className="lg:col-span-4 space-y-4">
            <div className="bg-white border border-slate-100 rounded-2xl p-5 space-y-4 shadow-sm">
              <h4 className="font-display font-extrabold text-slate-900 text-base border-b border-slate-100 pb-3">
                Draw Summary
              </h4>

              <div className="space-y-3 text-sm">
                <div>
                  <span className="text-xs font-bold text-slate-400 block uppercase">Lottery Name</span>
                  <span className="text-base font-extrabold text-slate-950 mt-0.5 block">{selectedResult.lotteryName}</span>
                </div>
                <div>
                  <span className="text-xs font-bold text-slate-400 block uppercase">Draw Date</span>
                  <span className="text-sm font-bold text-slate-800 mt-0.5 block">{selectedResult.drawDate}</span>
                </div>
                <div>
                  <span className="text-xs font-bold text-slate-400 block uppercase">Verification Status</span>
                  <span className="inline-flex items-center gap-1.5 bg-emerald-50 border border-emerald-100 text-emerald-700 text-xs font-bold px-3 py-1 rounded-full mt-1.5">
                    ✓ Verified by Commission
                  </span>
                </div>
              </div>

              <div className="bg-brand-blue/5 border border-brand-blue/10 p-4 rounded-xl space-y-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">How to verify?</span>
                <p className="text-xs text-brand-navy leading-relaxed">
                  Compare your ticket prefix series and numbers with the official results banner. Winnings are automatically processed within 72 hours.
                </p>
              </div>
            </div>

            {/* Quick Links / Navigation helper */}
            <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm space-y-3">
              <h5 className="font-bold text-slate-900 text-sm">Recent Draws Results</h5>
              <div className="space-y-2">
                {results.map(r => (
                  <button
                    key={r.id}
                    onClick={() => {
                      setSelectedResult(r);
                      setZoomLevel(1);
                    }}
                    className={`w-full text-left p-3 rounded-xl border transition-all flex items-center justify-between ${
                      selectedResult?.id === r.id
                        ? 'border-brand-blue bg-brand-blue/5 text-brand-blue font-bold shadow-sm'
                        : 'border-slate-100 bg-white text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <div>
                      <span className="text-xs block leading-tight">{r.lotteryName}</span>
                      <span className="text-[10px] text-slate-400 block mt-0.5">{r.drawDate}</span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-400" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="text-center py-16 bg-white border border-slate-100 rounded-2xl max-w-lg mx-auto">
          <RefreshCw className="w-10 h-10 text-slate-300 mx-auto mb-3 animate-spin" />
          <p className="text-slate-500 font-bold">No draw results found for selected date</p>
          <p className="text-xs text-slate-400 mt-1">Please pick a different draw date or click on recent draws list.</p>
          <button
            onClick={() => setSelectedResult(results[0] || null)}
            className="mt-4 bg-brand-blue hover:bg-brand-blue/90 text-white text-xs font-bold px-4 py-2 rounded-xl transition-all shadow-sm"
          >
            Show Most Recent Results
          </button>
        </div>
      )}
    </div>
  );
};
