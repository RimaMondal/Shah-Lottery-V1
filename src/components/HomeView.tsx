import React, { useState } from 'react';
import { ShieldCheck, TrendingUp, Headphones, Star, ArrowRight, Flame } from 'lucide-react';
import { Lottery, Winner, Result, SystemSettings } from '../db';
import { Carousel } from './Carousel';
import { translations } from '../translations';

interface HomeViewProps {
  lotteries: Lottery[];
  winners: Winner[];
  results: Result[];
  onSelectLottery: (lottery: Lottery) => void;
  onNavigate: (view: string) => void;
  settings: SystemSettings;
  lang: 'en' | 'mr';
}

export const HomeView: React.FC<HomeViewProps> = ({ 
  lotteries, 
  onSelectLottery, 
  onNavigate,
  settings,
  lang
}) => {
  const excluded = settings.excludedCategories || [];
  const t = translations[lang] || translations.en;
  
  const [feedbackName, setFeedbackName] = useState('');
  const [feedbackRating, setFeedbackRating] = useState(5);
  const [feedbackMsg, setFeedbackMsg] = useState('');
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);

  const defaultTestimonials = [
    {
      name: "Rajesh Kumar",
      rating: 5,
      message: lang === 'mr' 
        ? "मी या प्लॅटफॉर्मवरून ₹१ लाख जिंकले! पेमेंट अगदी जलद आणि थेट बँक खात्यात झाले."
        : "I won ₹1 Lakh on Rajshree Evening! The payment was incredibly fast and directly credited.",
      date: "2026-06-25T10:00:00.000Z"
    },
    {
      name: "Priya Sharma",
      rating: 5,
      message: lang === 'mr'
        ? "खूपच सोपे आणि पारदर्शक डिझाईन. सरकारी निकाल पत्रक लगेच उपलब्ध होते."
        : "Extremely simple and transparent design. The official result sheets are uploaded instantly.",
      date: "2026-06-20T12:00:00.000Z"
    },
    {
      name: "Amit Patel",
      rating: 5,
      message: lang === 'mr'
        ? "उत्कृष्ट ग्राहक सेवा आणि तिकीट बुक करण्याची सोपी पद्धत. खूप आवडले!"
        : "Great customer service and very easy ticket customizer options. Highly recommended!",
      date: "2026-06-15T08:30:00.000Z"
    }
  ];

  const [testimonials, setTestimonials] = useState<any[]>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("sl_user_feedback") || '[]');
      return [...saved, ...defaultTestimonials];
    } catch {
      return defaultTestimonials;
    }
  });

  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedbackName || !feedbackMsg) return;
    
    const key = "sl_user_feedback";
    const existing = JSON.parse(localStorage.getItem(key) || '[]');
    const item = {
      name: feedbackName,
      rating: feedbackRating,
      message: feedbackMsg,
      date: new Date().toISOString()
    };
    localStorage.setItem(key, JSON.stringify([item, ...existing]));

    setTestimonials([item, ...testimonials]);
    setFeedbackSubmitted(true);
    setFeedbackName('');
    setFeedbackRating(5);
    setFeedbackMsg('');
  };

  // Helper to format date beautifully
  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  return (
    <div className="flex-1 space-y-12 animate-fade-up">
      {/* Premium Light-Themed Hero Section */}
      <section className="bg-gradient-to-br from-indigo-50/70 via-white to-slate-50/40 text-slate-900 pt-12 pb-16 border-b border-slate-150 relative overflow-hidden text-center" id="home-hero">
        <div className="container max-w-6xl mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-6 mb-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-indigo-100/60 border border-indigo-200/50 text-indigo-700 text-xs font-bold rounded-full uppercase tracking-wider">
              🚀 {t.govAuth}
            </div>
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight leading-tight text-slate-900">
              {t.heroTitle} <span className="text-indigo-600 block sm:inline">{t.heroTitleAccent}</span>
            </h1>
            <p className="text-slate-600 text-xs sm:text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
              {t.heroSubtitle}
            </p>
          </div>

          {/* Autoplay Carousel */}
          <div className="max-w-5xl mx-auto mt-6">
            <Carousel 
              lotteries={lotteries} 
              onSelect={(id) => {
                const lottery = lotteries.find((l) => l.id === id);
                if (lottery) onSelectLottery(lottery);
              }} 
            />
          </div>
        </div>
      </section>

      {/* Trust Stats Bar */}
      <div className="container max-w-6xl mx-auto px-4">
        <div className="bg-white border border-slate-150 rounded-2xl p-6 md:p-8 shadow-sm grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <div className="text-2xl md:text-3xl font-black text-slate-900">
              {settings.statPrizesDisbursed || '₹847 Cr+'}
            </div>
            <p className="text-[10px] sm:text-xs text-slate-500 font-bold uppercase tracking-wider mt-1">{t.prizesDisbursed}</p>
          </div>
          <div>
            <div className="text-2xl md:text-3xl font-black text-indigo-600">
              {settings.statVerifiedWinners || '3.2L+'}
            </div>
            <p className="text-[10px] sm:text-xs text-slate-500 font-bold uppercase tracking-wider mt-1">{t.verifiedWinners}</p>
          </div>
          <div>
            <div className="text-2xl md:text-3xl font-black text-emerald-600">
              {settings.statSecurePayouts || '100%'}
            </div>
            <p className="text-[10px] sm:text-xs text-slate-500 font-bold uppercase tracking-wider mt-1">{t.securePayouts}</p>
          </div>
          <div>
            <div className="text-2xl md:text-3xl font-black text-amber-600">
              {settings.statLicensedTrust || '14+ Yrs'}
            </div>
            <p className="text-[10px] sm:text-xs text-slate-500 font-bold uppercase tracking-wider mt-1">{t.licensedTrust}</p>
          </div>
        </div>
      </div>

      {/* Active Lotteries Listing Row */}
      <section className="container max-w-6xl mx-auto px-4 text-center" id="active-draws-listing">
        <div className="flex flex-col sm:flex-row items-center justify-between border-b border-slate-200 pb-4 mb-8 gap-4">
          <div className="text-center sm:text-left">
            <h2 className="text-xl md:text-2xl font-black text-slate-900">{t.exploreTitle}</h2>
            <p className="text-xs text-slate-500 mt-1">{t.exploreSubtitle}</p>
          </div>
          <button 
            onClick={() => onNavigate('lotteries')} 
            className="text-xs font-bold text-indigo-600 hover:text-indigo-700 hover:underline flex items-center gap-1 cursor-pointer"
          >
            {lang === 'mr' ? 'सर्व ड्रॉ पहा' : 'View All Draws'} <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {lotteries.filter((l) => l.status === 'active' && !excluded.includes(l.category)).slice(0, 3).map((lottery) => {
            const soldPercent = Math.round((lottery.soldCount / lottery.totalCount) * 100);
            return (
              <div 
                key={lottery.id}
                className="bg-white border border-slate-150 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between text-left"
              >
                <div className="p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="bg-indigo-50 text-indigo-600 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                      {lottery.category}
                    </span>
                    <span className="text-xs font-bold text-slate-400">
                      {lang === 'mr' ? 'बंद:' : 'Close:'} {lottery.salesCloseTime}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base font-black text-slate-900 leading-tight">{lottery.name}</h3>
                    <p className="text-[10px] text-slate-500 mt-0.5">{t.drawDate}: {formatDate(lottery.drawDate)}</p>
                  </div>

                  <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-100 flex items-center justify-between">
                    <div>
                      <div className="text-[9px] text-slate-500 font-bold uppercase tracking-wider">{lang === 'mr' ? '१ ले बक्षीस' : '1st Prize'}</div>
                      <div className="text-lg font-black text-yellow-600">{lottery.firstPrize}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-[9px] text-slate-500 font-bold uppercase tracking-wider">{lang === 'mr' ? 'तिकीट' : 'Ticket'}</div>
                      <div className="text-sm font-bold text-slate-800">₹{lottery.ticketPrice}</div>
                    </div>
                  </div>

                  {/* Progress Indicator */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-[10px] font-bold text-slate-500">
                      <span>{soldPercent}% {lang === 'mr' ? 'तिकीट विक्री' : 'Tickets Sold'}</span>
                      <span className="text-rose-500 flex items-center gap-0.5 animate-pulse">
                        <Flame className="w-3 h-3 text-rose-500" />
                        {lottery.totalCount - lottery.soldCount} {lang === 'mr' ? 'शिल्लक' : 'left'}
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${soldPercent}%` }} />
                    </div>
                  </div>
                </div>

                <div className="bg-slate-50/50 border-t border-slate-100 p-4 flex items-center justify-between gap-4">
                  <div className="text-slate-900 font-bold text-sm">
                    ₹{lottery.ticketPrice} <span className="text-[10px] font-normal text-slate-400">/ {lang === 'mr' ? 'तिकीट' : 'ticket'}</span>
                  </div>
                  <button 
                    onClick={() => onSelectLottery(lottery)}
                    className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg text-xs transition-colors flex items-center gap-1 cursor-pointer shadow-sm"
                  >
                    {t.buyTicket}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Why Choose Us & Security */}
      <section className="bg-white border-y border-slate-150 py-12 text-center" id="about-section">
        <div className="container max-w-6xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-4 space-y-4 text-center lg:text-left">
            <div className="text-indigo-600 text-xs font-bold uppercase tracking-wider">🔒 {lang === 'mr' ? 'नियामक अनुपालन' : 'Regulatory Compliance'}</div>
            <h2 className="text-2xl md:text-3xl font-black text-slate-900 leading-tight">
              {lang === 'mr' ? '१००% अधिकृत आणि कायदेशीर लॉटरी' : '100% Authorized & Legal Lotteries'}
            </h2>
            <p className="text-xs text-slate-500 leading-relaxed">
              {lang === 'mr' 
                ? 'आम्ही केवळ परवानाधारक सरकारी वितरक आणि संचालनालयांसोबत काम करतो. प्रत्येक डिजिटल पावती आमच्या सुरक्षित साइट व्हॉल्टमध्ये संग्रहित केलेल्या प्रत्यक्ष तिकिटाशी जुळते.' 
                : 'We cooperate exclusively with licensed government distributors and directorates. Every digital receipt corresponds to an audited, secure physical voucher stored securely on our site vault.'}
            </p>
          </div>
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
            <div className="p-5 border border-slate-100 rounded-xl space-y-3 bg-slate-50/50">
              <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center text-indigo-600">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-sm text-slate-900">{lang === 'mr' ? 'परवानाधारक ऑपरेटर' : 'Licensed Operator'}</h4>
              <p className="text-[11px] text-slate-500 leading-relaxed">{lang === 'mr' ? 'लॉटरी नियमन नियमांचे पूर्णपणे पालन करणारा मान्यताप्राप्त ऑपरेटर.' : 'Approved operator fully compliant with the Lotteries Regulation rules.'}</p>
            </div>
            <div className="p-5 border border-slate-100 rounded-xl space-y-3 bg-slate-50/50">
              <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center text-emerald-600">
                <TrendingUp className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-sm text-slate-900">{lang === 'mr' ? 'गॅरंटीड पेआउट' : 'Guaranteed Payout'}</h4>
              <p className="text-[11px] text-slate-500 leading-relaxed">{lang === 'mr' ? 'जिंकलेली रक्कम कोणत्याही कपातीशिवाय थेट बँक किंवा UPI मध्ये पाठवली जाते.' : 'Prizes won are sent directly to bank or UPI without hidden platform cuts.'}</p>
            </div>
            <div className="p-5 border border-slate-100 rounded-xl space-y-3 bg-slate-50/50">
              <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center text-amber-600">
                <Headphones className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-sm text-slate-900">{lang === 'mr' ? '२४/७ ग्राहक सेवा' : '24/7 Support'}</h4>
              <p className="text-[11px] text-slate-500 leading-relaxed">{lang === 'mr' ? 'डिपॉझिट, विथड्रॉल किंवा कोणत्याही मदतीसाठी त्वरित सपोर्ट मिळवा.' : 'Get instant live ticket support for claims, deposits and general assistance.'}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-white border-t border-slate-150 py-12 text-center" id="testimonials-section">
        <div className="container max-w-6xl mx-auto px-4 space-y-8">
          <div className="text-center space-y-2 max-w-xl mx-auto">
            <span className="bg-indigo-50 text-indigo-700 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider inline-block">
              ⭐ {lang === 'mr' ? 'खरे अनुभव' : 'User Testimonials'}
            </span>
            <h2 className="text-2xl md:text-3xl font-black text-slate-900">
              {lang === 'mr' ? 'आमच्या विजेत्यांचे काय म्हणणे आहे' : 'What Our Players Say'}
            </h2>
            <p className="text-xs text-slate-500">
              {lang === 'mr' 
                ? 'आमच्या भाग्यवान ड्रॉ विजेत्यांकडून त्यांच्या पारदर्शक अनुभव आणि जलद बक्षीस दाव्यांबद्दल ऐका.' 
                : 'Hear from our lucky draw champions about their transparent experience and fast prize claims.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            {testimonials.slice(0, 6).map((item, idx) => (
              <div key={idx} className="bg-slate-50/50 border border-slate-150 p-5 rounded-2xl space-y-3 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center font-bold text-[10px] text-indigo-700">
                        {item.name.substring(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <h4 className="font-bold text-xs text-slate-900">{item.name}</h4>
                        <span className="text-[9px] text-slate-400">Verified User</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: 5 }).map((_, starIdx) => (
                        <Star 
                          key={starIdx}
                          className={`w-3.5 h-3.5 ${
                            starIdx < item.rating 
                              ? 'fill-yellow-400 text-yellow-400' 
                              : 'text-slate-200'
                          }`} 
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed italic">"{item.message}"</p>
                </div>
                {item.date && (
                  <div className="text-[9px] text-slate-400 text-right font-medium mt-2">
                    {formatDate(item.date)}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Give Feedback Section */}
      <section className="bg-slate-50/60 border-t border-slate-150 py-12 text-center" id="feedback-section">
        <div className="container max-w-2xl mx-auto px-4 space-y-6">
          <div className="text-center space-y-2">
            <div className="text-indigo-600 text-xs font-bold uppercase tracking-wider">💬 {t.feedbackTitle}</div>
            <h2 className="text-2xl md:text-3xl font-black text-slate-900">{t.feedbackSubtitle}</h2>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              {t.feedbackDesc}
            </p>
          </div>

          {feedbackSubmitted ? (
            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 text-center space-y-3 animate-fade-in">
              <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto text-xl font-bold">✓</div>
              <h3 className="font-bold text-sm text-slate-900">{t.feedbackSuccess}</h3>
              <button 
                onClick={() => setFeedbackSubmitted(false)}
                className="text-xs text-indigo-600 font-bold hover:underline cursor-pointer"
              >
                {t.submitAnother}
              </button>
            </div>
          ) : (
            <form onSubmit={handleFeedbackSubmit} className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-sm text-left">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">{t.yourName}</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rajesh Kumar"
                    value={feedbackName}
                    onChange={(e) => setFeedbackName(e.target.value)}
                    className="w-full text-xs h-10 border border-slate-200 rounded-lg bg-slate-50 px-3 text-slate-800 focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">{t.rating}</label>
                  <div className="flex items-center gap-1.5 h-10">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setFeedbackRating(star)}
                        className="p-1 hover:scale-110 transition-transform cursor-pointer"
                      >
                        <Star 
                          className={`w-5 h-5 ${
                            star <= feedbackRating 
                              ? 'fill-yellow-400 text-yellow-400' 
                              : 'text-slate-300'
                          }`} 
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">{t.message}</label>
                <textarea
                  required
                  rows={3}
                  placeholder="Tell us about your experience..."
                  value={feedbackMsg}
                  onChange={(e) => setFeedbackMsg(e.target.value)}
                  className="w-full text-xs border border-slate-200 rounded-lg bg-slate-50 p-3 text-slate-800 focus:outline-none focus:border-indigo-500 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs transition-all shadow-sm cursor-pointer"
              >
                {t.submitFeedback}
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};
