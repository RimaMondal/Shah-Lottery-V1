import React, { useState } from 'react';
import { Order } from '../db';
import { Ticket, Award, Calendar, Receipt, ChevronDown, CheckCircle, Clock, AlertTriangle } from 'lucide-react';

interface MyTicketsProps {
  orders: Order[];
}

export const MyTickets: React.FC<MyTicketsProps> = ({ orders }) => {
  const [activeTab, setActiveTab] = useState<'All' | 'Approved' | 'Pending' | 'Rejected'>('All');
  const [expandedOrderId, setExpandedOrderId] = useState<string | null>(null);

  // Filter orders based on payment/result status
  const filteredOrders = orders.filter(o => {
    if (activeTab === 'All') return true;
    return o.paymentStatus === activeTab;
  });

  const getPaymentStatusBadge = (status: string) => {
    switch (status) {
      case 'Approved':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-brand-green bg-brand-green/10 border border-brand-green/20 px-2.5 py-1 rounded-full">
            <CheckCircle className="w-3.5 h-3.5" />
            Approved
          </span>
        );
      case 'Pending':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-600 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-full">
            <Clock className="w-3.5 h-3.5" />
            Pending Approval
          </span>
        );
      case 'Rejected':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-brand-red bg-brand-red/10 border border-brand-red/20 px-2.5 py-1 rounded-full">
            <AlertTriangle className="w-3.5 h-3.5" />
            Rejected
          </span>
        );
      default:
        return null;
    }
  };

  const getResultStatusBadge = (status: string, prize: string) => {
    switch (status) {
      case 'Won':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-800 bg-amber-100 border border-amber-200 px-2.5 py-1 rounded-full animate-pulse">
            🏆 Won {prize}
          </span>
        );
      case 'Lost':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-500 bg-slate-50 border border-slate-200 px-2.5 py-1 rounded-full">
            Better luck next time
          </span>
        );
      case 'Waiting':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-brand-blue bg-brand-blue/5 border border-brand-blue/15 px-2.5 py-1 rounded-full">
            Awaiting Draw
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-xl font-display font-extrabold text-slate-900">
            My Purchased Tickets
          </h3>
          <p className="text-sm text-slate-500">
            Keep track of your active lotteries, payment status and prize history.
          </p>
        </div>

        {/* Filters */}
        <div className="bg-slate-100 p-1 rounded-xl flex gap-1 self-start">
          {(['All', 'Approved', 'Pending', 'Rejected'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeTab === tab
                  ? 'bg-white text-brand-navy shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {filteredOrders.length === 0 ? (
        <div className="text-center py-16 bg-white border border-slate-100 rounded-2xl">
          <Ticket className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <p className="text-slate-500 font-medium">No tickets found in this tab.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredOrders.map((o) => {
            const isExpanded = expandedOrderId === o.id;
            return (
              <div
                key={o.id}
                className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all"
              >
                {/* Main Row */}
                <div
                  onClick={() => setExpandedOrderId(isExpanded ? null : o.id)}
                  className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer select-none"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-brand-navy-dark flex items-center justify-center text-brand-gold flex-shrink-0">
                      <Ticket className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400 block">
                        Series {o.selectedSeries} Draw
                      </span>
                      <h4 className="font-extrabold text-slate-950 text-base leading-snug">
                        {o.lotteryName}
                      </h4>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1 text-xs text-slate-500">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" />
                          Draw: {o.drawDate}
                        </span>
                        <span className="font-semibold text-slate-900">
                          {o.ticketNumbers.length} {o.ticketNumbers.length === 1 ? 'Ticket' : 'Tickets'}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Status Badges */}
                  <div className="flex flex-wrap items-center gap-3">
                    <div className="flex flex-col gap-1.5 md:items-end">
                      <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Payment</span>
                      {getPaymentStatusBadge(o.paymentStatus)}
                    </div>
                    <div className="flex flex-col gap-1.5 md:items-end">
                      <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Outcome</span>
                      {getResultStatusBadge(o.resultStatus, o.prizeAmount)}
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-400 transition-transform hidden md:block ${
                        isExpanded ? 'rotate-180' : ''
                      }`}
                    />
                  </div>
                </div>

                {/* Expanded details */}
                {isExpanded && (
                  <div className="bg-slate-50/50 border-t border-slate-100 p-5 space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
                      <div className="space-y-1.5">
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Booking Details</span>
                        <div className="flex items-center gap-2 text-slate-700">
                          <Receipt className="w-4 h-4 text-slate-400" />
                          <span className="font-bold">ID:</span>
                          <span className="font-mono font-bold text-brand-blue">{o.id}</span>
                        </div>
                        <div className="text-slate-500 text-xs">
                          Booked on: {o.bookingDate}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Ticket Numbers</span>
                        <div className="flex flex-wrap gap-1.5">
                          {o.ticketNumbers.map((num) => (
                            <span
                              key={num}
                              className="bg-brand-blue/5 border border-brand-blue/15 text-brand-navy font-bold font-mono px-2.5 py-1 rounded-lg text-xs"
                            >
                              {o.selectedSeries}-{num}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Financial Summary</span>
                        <div className="flex justify-between items-center text-slate-700">
                          <span>Total Amount Paid:</span>
                          <span className="font-bold text-slate-900">₹{o.totalAmount}</span>
                        </div>
                        <div className="flex justify-between items-center text-slate-500 text-xs">
                          <span>Payment Method:</span>
                          <span className="font-semibold text-slate-700">{o.paymentMethod}</span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-brand-navy-dark text-white p-3.5 rounded-xl text-xs flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-brand-gold animate-pulse"></span>
                        <span>Official verification ticket receipt certificate is active.</span>
                      </div>
                      <button
                        onClick={() => window.print()}
                        className="text-brand-gold font-bold hover:underline"
                      >
                        Print Ticket
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
