import React, { useState } from 'react';
import { Ticket, Calendar, Clock } from 'lucide-react';
import { Order } from '../db';
import { translations } from '../translations';

interface MyTicketsViewProps {
  orders: Order[];
  lang: 'en' | 'mr';
}

export const MyTicketsView: React.FC<MyTicketsViewProps> = ({ orders, lang }) => {
  const [activeTab, setActiveTab] = useState<string>('all');
  const t = translations[lang] || translations.en;

  const tabs = [
    { id: 'all', label: t.allOrders },
    { id: 'Approved', label: t.confirmed },
    { id: 'Pending', label: t.pendingApproval },
    { id: 'Won', label: t.wonDraws },
  ];

  // Helper to format date beautifully
  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  // Only show past 3 months orders as per client requirements
  const filteredOrders = orders.filter((o) => {
    // 1. Tab filter
    if (activeTab !== 'all') {
      if (activeTab === 'Won') {
        if (o.resultStatus !== 'Won') return false;
      } else {
        if (o.paymentStatus !== activeTab) return false;
      }
    }

    // 2. 3 Months Filter
    try {
      const orderDate = new Date(o.bookingDate.split(' ')[0]);
      const now = new Date();
      
      // Let's calculate difference in months
      const diffTime = Math.abs(now.getTime() - orderDate.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      
      // 90 days is approximately 3 months
      return diffDays <= 90;
    } catch (err) {
      return true;
    }
  });

  return (
    <div className="flex-1 container max-w-6xl mx-auto py-8 px-4 animate-fade-up text-center space-y-6">
      
      {/* Page Title & Centered Header */}
      <div className="max-w-3xl mx-auto space-y-2">
        <span className="bg-indigo-100 text-indigo-700 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider inline-block">
          🎫 {t.myInventory}
        </span>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
          {t.activeStubs}
        </h1>
        <p className="text-xs text-slate-500">
          {t.activeStubsDesc}
        </p>
      </div>

      {/* 3 Months Requirement Warning banner */}
      <div className="bg-amber-50 border border-amber-200 text-amber-800 text-xs px-4 py-3 rounded-xl max-w-3xl mx-auto font-bold">
        📢 {t.only3MonthsTicketsShown}
      </div>

      {/* Tabs navigation */}
      <div className="flex items-center justify-center gap-1.5 border-b border-slate-200 pb-px overflow-x-auto whitespace-nowrap">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2.5 text-xs font-black border-b-2 tracking-tight transition-all cursor-pointer ${
              activeTab === tab.id
                ? 'border-indigo-600 text-indigo-600'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Ticket List */}
      {filteredOrders.length === 0 ? (
        <div className="text-center py-16 border border-dashed border-slate-200 rounded-2xl bg-white max-w-3xl mx-auto">
          <Ticket className="w-10 h-10 text-slate-300 mx-auto mb-3" />
          <h3 className="font-bold text-slate-900 text-sm">{t.noTicketsFound}</h3>
          <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">{t.noTicketsFoundDesc}</p>
        </div>
      ) : (
        <div className="space-y-6 max-w-3xl mx-auto text-left">
          {filteredOrders.map((order) => {
            const statusColors = {
              Approved: 'bg-emerald-50 text-emerald-700 border-emerald-200/50',
              Pending: 'bg-amber-50 text-amber-700 border-amber-200/50',
              Rejected: 'bg-rose-50 text-rose-700 border-rose-200/50',
            };
            const resultColors = {
              Won: 'bg-yellow-50 text-yellow-800 border-yellow-200/50',
              Lost: 'bg-slate-100 text-slate-500 border-slate-200',
              Waiting: 'bg-slate-50 text-slate-500 border-slate-100',
            };

            return (
              <div 
                key={order.id}
                className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm flex flex-col md:flex-row divide-y md:divide-y-0 md:divide-x divide-slate-100"
              >
                {/* Left ticket specs */}
                <div className="p-5 flex-1 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <div className="text-[10px] text-indigo-600 font-bold uppercase tracking-wider">{t.officialStub}</div>
                      <h3 className="font-black text-slate-900 text-base mt-0.5">{order.lotteryName}</h3>
                    </div>
                    <span className="text-[10px] text-slate-400 font-bold font-mono bg-slate-50 px-2.5 py-1 rounded border self-start sm:self-auto">
                      ID: {order.id}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs bg-slate-50 p-4 rounded-xl border border-slate-100">
                    <div>
                      <span className="text-slate-400 block mb-0.5">{t.drawDate}</span>
                      <span className="font-bold text-slate-800 flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-slate-400" />
                        {formatDate(order.drawDate)}
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-400 block mb-0.5">{t.seriesPrefix}</span>
                      <span className="font-black text-indigo-600 block">Series {order.selectedSeries}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block mb-0.5">{t.bookingDate}</span>
                      <span className="font-bold text-slate-800 flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        {order.bookingDate}
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-400 block mb-0.5">{t.totalPaid}</span>
                      <span className="font-bold text-slate-800 block">₹{order.totalAmount}</span>
                    </div>
                  </div>

                  {/* Selected ticket numbers */}
                  <div className="space-y-1.5">
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">{t.yourTicketNumbers}</span>
                    <div className="flex flex-wrap gap-1.5">
                      {order.ticketNumbers.map((num) => (
                        <span 
                          key={num}
                          className="bg-indigo-50 border border-indigo-100 rounded-md px-2.5 py-1 text-xs font-bold text-indigo-700 font-mono"
                        >
                          {order.selectedSeries}-{num}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right verification stubs */}
                <div className="p-5 md:w-52 shrink-0 flex flex-col justify-center space-y-3 bg-slate-50/50">
                  <div className="flex flex-col gap-1.5">
                    <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">{lang === 'mr' ? 'पेमेंट मंजुरी' : 'Payment Clearance'}</span>
                    <span className={`text-[10px] font-bold border px-2.5 py-1 rounded-full text-center inline-block ${statusColors[order.paymentStatus]}`}>
                      {order.paymentStatus === 'Approved' ? '✓ ' + t.confirmed : order.paymentStatus === 'Pending' ? '⌚ ' + t.awaitingAdmin : '✕ Rejected'}
                    </span>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">{lang === 'mr' ? 'सोडत निकाल' : 'Draw Results'}</span>
                    <span className={`text-[10px] font-bold border px-2.5 py-1 rounded-full text-center inline-block ${resultColors[order.resultStatus]}`}>
                      {order.resultStatus === 'Won' ? '🏆 Won: ' + order.prizeAmount : order.resultStatus === 'Lost' ? '✕ ' + t.noPrize : '⌚ Waiting'}
                    </span>
                  </div>

                  {order.resultStatus === 'Won' && (
                    <div className="text-center p-2.5 bg-yellow-50 border border-yellow-200 rounded-xl">
                      <span className="text-[10px] font-bold text-yellow-800 block">{t.totalWon}</span>
                      <span className="text-sm font-black text-yellow-600 block font-mono">₹{order.prizeAmount}</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
