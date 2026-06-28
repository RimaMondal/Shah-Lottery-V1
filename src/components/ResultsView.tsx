import React, { useState } from 'react';
import { ZoomIn, ZoomOut, Download, Calendar, Sparkles } from 'lucide-react';
import { Result } from '../db';
import { translations, translateDynamic } from '../translations';

interface ResultsViewProps {
  results: Result[];
  lang: 'en' | 'mr';
}

export const ResultsView: React.FC<ResultsViewProps> = ({ results, lang }) => {
  const t = translations[lang] || translations.en;
  const [zoomMap, setZoomMap] = useState<Record<string, boolean>>({});
  const [selectedDate, setSelectedDate] = useState<string>('2026-06-27');

  // Filter list by selected date
  const matchedResults = results.filter((r) => r.drawDate === selectedDate);

  // Fallback: If no match for selected date, show all results sorted by date (latest first)
  const resultsToRender = matchedResults.length > 0 ? matchedResults : results.sort((a, b) => b.drawDate.localeCompare(a.drawDate));

  // Helper to format date beautifully
  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  const toggleImgZoom = (imgId: string) => {
    setZoomMap(prev => ({ ...prev, [imgId]: !prev[imgId] }));
  };

  // Restrict calendar picker to last 3 months
  const minDate = new Date(new Date().getTime() - 86400000 * 90).toISOString().substring(0, 10);
  const maxDate = new Date().toISOString().substring(0, 10);

  return (
    <div className="flex-1 container max-w-6xl mx-auto py-8 px-4 animate-fade-up text-center space-y-8">
      
      {/* Centered Heading */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 border-b border-slate-200 pb-5 max-w-4xl mx-auto">
        <div className="text-center md:text-left space-y-1.5">
          <span className="bg-indigo-100 text-indigo-700 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider inline-block">
            📋 {translateDynamic(t.drawResults, lang)}
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900">{translateDynamic(t.pastResultsTitle, lang)}</h1>
          <p className="text-xs text-slate-500">{translateDynamic(t.pastResultsDesc, lang)}</p>
        </div>

        {/* Date Picker strictly limited to last 3 months */}
        <div className="flex items-center gap-2.5 bg-white border border-slate-250 px-4 py-2.5 rounded-xl shadow-sm self-center shrink-0">
          <Calendar className="w-4 h-4 text-indigo-600 shrink-0" />
          <input
            type="date"
            min={minDate}
            max={maxDate}
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="text-xs font-bold text-slate-800 bg-transparent focus:outline-none cursor-pointer"
          />
        </div>
      </div>

      {/* Main Results Gallery Stack */}
      {resultsToRender.length === 0 ? (
        <div className="text-center py-20 border border-dashed border-slate-200 rounded-3xl bg-white max-w-4xl mx-auto">
          <Sparkles className="w-12 h-12 text-slate-300 mx-auto mb-4" />
          <h3 className="font-bold text-slate-900 text-base">{translateDynamic(t.noResultsDate, lang)} ({formatDate(selectedDate)})</h3>
          <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
            {lang === 'mr' ? 'कृपया दुसरी तारीख निवडा किंवा नंतर तपासा.' : 'Please search another date or view current results below.'}
          </p>
        </div>
      ) : (
        <div className="max-w-4xl mx-auto space-y-12">
          
          {/* Header stating what we are rendering */}
          <div className="text-xs font-bold text-slate-500 bg-slate-50 border border-slate-100 py-2.5 rounded-lg max-w-md mx-auto">
            {matchedResults.length > 0 
              ? `${lang === 'mr' ? 'या तारखेचे एकूण निकाल:' : 'Total Results Found for'} ${formatDate(selectedDate)}: ${matchedResults.length}`
              : (lang === 'mr' ? 'मागील सक्रिय निकाल फलक' : 'Past Active Bumper Draws Board')}
          </div>

          <div className="space-y-10">
            {resultsToRender.map((result) => {
              const urls = result.imageUrls && result.imageUrls.length > 0 
                ? result.imageUrls 
                : [result.imageUrl || ""];

              return (
                <div key={result.id} className="space-y-4 animate-fade-in text-left">
                  
                  {/* Results Block */}
                  <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
                    
                    {/* Header bar (White theme, pure light styles) */}
                    <div className="p-4 sm:p-5 border-b border-slate-250 bg-slate-50/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-slate-800">
                      <div>
                        <h3 className="text-base font-black tracking-tight text-slate-900">
                          {translateDynamic(result.lotteryName, lang)}
                        </h3>
                        <span className="text-xs text-slate-500 font-semibold">
                          {translateDynamic(t.drawDate, lang)}: {formatDate(result.drawDate)}
                        </span>
                      </div>
                      
                      {urls.length > 0 && (
                        <span className="bg-indigo-50 text-indigo-700 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase self-start sm:self-auto shrink-0">
                          {urls.length} {lang === 'mr' ? 'प्रतिमा निकाल' : 'Result sheets'}
                        </span>
                      )}
                    </div>

                    {/* Core result images list (sequentially rendered top to bottom) */}
                    <div className="bg-white p-4 sm:p-6 divide-y divide-slate-100 space-y-8">
                      {urls.map((url, imgIdx) => {
                        const imgId = `${result.id}-img-${imgIdx}`;
                        const isZoomed = !!zoomMap[imgId];
                        return (
                          <div key={imgIdx} className="pt-6 first:pt-0 flex flex-col items-center justify-center">
                            {urls.length > 1 && (
                              <span className="text-[10px] font-black uppercase text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-full mb-4 self-center">
                                {lang === 'mr' ? `निकाल पत्रक ${imgIdx + 1}` : `Result Sheet ${imgIdx + 1}`}
                              </span>
                            )}
                            
                            <div className="bg-slate-50/40 rounded-xl p-3 border border-slate-100 flex items-center justify-center min-h-[300px] w-full overflow-hidden relative">
                              <img
                                src={url}
                                alt="Government draw outcome sheet"
                                referrerPolicy="no-referrer"
                                className={`transition-all duration-300 rounded-lg object-contain max-h-[600px] ${
                                  isZoomed ? 'scale-150 cursor-zoom-out' : 'scale-100 hover:scale-[1.01] cursor-zoom-in'
                                }`}
                                onClick={() => toggleImgZoom(imgId)}
                              />
                            </div>

                            <div className="flex items-center gap-2.5 mt-4">
                              <button
                                onClick={() => toggleImgZoom(imgId)}
                                className="px-3.5 py-2 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer text-slate-700 transition-colors shadow-sm"
                              >
                                {isZoomed ? <ZoomOut className="w-4 h-4 text-indigo-600" /> : <ZoomIn className="w-4 h-4 text-indigo-600" />}
                                {isZoomed ? translateDynamic(t.normalView, lang) : translateDynamic(t.zoomImage, lang)}
                              </button>
                              <a
                                href={url}
                                download={`result-${result.lotteryId}-${imgIdx + 1}.jpg`}
                                target="_blank"
                                rel="noreferrer"
                                className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer text-white transition-colors shadow-sm"
                              >
                                <Download className="w-4 h-4" />
                                {translateDynamic(t.downloadSheet, lang)} {urls.length > 1 ? `#${imgIdx + 1}` : ''}
                              </a>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                </div>
              );
            })}
          </div>

          <p className="text-[11px] text-slate-400 text-center max-w-xl mx-auto leading-relaxed mt-6">
            {translateDynamic(t.certDisclaimer, lang)}
          </p>
        </div>
      )}
    </div>
  );
};
