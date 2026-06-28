import React from 'react';
import { CheckCircle2, AlertCircle, Clock, Download, ArrowRight, Calendar, Ticket } from 'lucide-react';
import { Order } from '../db';

interface SuccessViewProps {
  order: Order | null;
  onNavigateToTickets: () => void;
  onNavigateToHome: () => void;
}

export const SuccessView: React.FC<SuccessViewProps> = ({ 
  order, 
  onNavigateToTickets, 
  onNavigateToHome 
}) => {
  if (!order) {
    return (
      <div className="flex-1 container py-16 text-center space-y-4">
        <AlertCircle className="w-12 h-12 text-rose-500 mx-auto" />
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Order Session Expired</h2>
        <p className="text-xs text-slate-500">We couldn't locate your recent booking details. Please visit My Tickets tab.</p>
        <button onClick={onNavigateToHome} className="px-5 py-2 bg-indigo-600 text-white font-bold text-xs rounded-xl cursor-pointer">
          Return Home
        </button>
      </div>
    );
  }

  const isPending = order.paymentStatus === 'Pending';

  const handleDownloadReceipt = () => {
    // Generate simple text-based data URL for receipt download
    const content = `
========================================
         SHAH LOTTERY RECEIPT
========================================
Receipt ID: ${order.id}
Date: ${order.bookingDate}
Customer Name: ${order.userName}
Customer Email: ${order.userEmail}

----------------------------------------
DRAW DETAILS:
----------------------------------------
Lottery Draw: ${order.lotteryName}
Draw Date: ${new Date(order.drawDate).toDateString()}
Series Prefix: Series ${order.selectedSeries}

----------------------------------------
SELECTED TICKET NUMBERS:
----------------------------------------
${order.ticketNumbers.map(n => `Series ${order.selectedSeries} - ${n}`).join('\n')}

----------------------------------------
BILLING BREAKDOWN:
----------------------------------------
Amount: ₹${order.totalAmount}
Payment Method: ${order.paymentMethod}
Payment Status: ${order.paymentStatus}

----------------------------------------
Thank you for playing with Shah Lottery.
Keep this receipt safe for claiming prizes.
========================================
`;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `receipt-${order.id}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="flex-1 container py-12 animate-fade-up text-left flex items-center justify-center">
      <div className="max-w-xl w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 shadow-xl space-y-6">
        
        {/* Success header animation block */}
        <div className="text-center space-y-3">
          <div className="w-14 h-14 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl flex items-center justify-center text-emerald-500 mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white">
            {isPending ? 'Reservation Pending!' : 'Booking Confirmed!'}
          </h1>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            {isPending 
              ? 'Your ticket numbers are successfully reserved. Please verify and pay cash at the counter.' 
              : 'Your payment verification has been cleared. Enjoy your digital lottery stubs below!'}
          </p>
        </div>

        {/* Receipt stub details */}
        <div className="border border-slate-200 dark:border-slate-850 rounded-2xl overflow-hidden divide-y divide-slate-150 dark:divide-slate-850">
          <div className="p-4 bg-slate-50 dark:bg-slate-950 flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-300">
            <span>Booking Receipt</span>
            <span className="font-mono text-indigo-600 dark:text-indigo-400">ID: {order.id}</span>
          </div>

          <div className="p-4 space-y-3 text-xs">
            <div className="flex justify-between">
              <span className="text-slate-400">Lottery Run:</span>
              <span className="font-bold text-slate-800 dark:text-slate-150">{order.lotteryName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Draw Date:</span>
              <span className="font-bold text-slate-800 dark:text-slate-150 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                {new Date(order.drawDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Series Prefix:</span>
              <span className="font-black text-indigo-600 dark:text-indigo-400">Series {order.selectedSeries}</span>
            </div>
            <div className="flex justify-between border-t border-slate-100 dark:border-slate-850 pt-2 font-bold text-slate-800 dark:text-slate-100 text-sm">
              <span>Total Amount:</span>
              <span className="text-yellow-500 text-base font-black">₹{order.totalAmount}</span>
            </div>
          </div>

          {/* Ticket Numbers row */}
          <div className="p-4 space-y-1.5 text-xs">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Allocated Numbers</span>
            <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto">
              {order.ticketNumbers.map((num) => (
                <span 
                  key={num}
                  className="bg-indigo-50 border border-indigo-100 dark:bg-indigo-950/40 dark:border-indigo-900/50 rounded-md px-2 py-0.5 text-xs font-bold text-indigo-700 dark:text-indigo-300 font-mono"
                >
                  {order.selectedSeries}-{num}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Reservation Timeline Flow block */}
        {isPending && (
          <div className="bg-amber-50 dark:bg-amber-950/20 border border-amber-100 dark:border-amber-900/40 rounded-2xl p-4 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-amber-800 dark:text-amber-400">
              <Clock className="w-4 h-4 animate-spin-slow" />
              Reservation Timeline Guide:
            </div>
            <div className="space-y-2 text-[11px] text-slate-500 leading-relaxed">
              <p>1. Your chosen numbers are locked for **2 hours**.</p>
              <p>2. Drop by our retail physical store at **Bara Bazaar, Delhi** within this window.</p>
              <p>3. Quote receipt ID **{order.id}** and hand over **₹{order.totalAmount}** cash.</p>
              <p>4. The admin will click approve, immediately activating your draw ticket stubs!</p>
            </div>
          </div>
        )}

        {/* Action Triggers */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            onClick={handleDownloadReceipt}
            className="h-11 border border-slate-200 dark:border-slate-800 hover:border-slate-300 text-slate-700 dark:text-slate-300 font-bold rounded-xl text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Download className="w-4 h-4" /> Download Receipt
          </button>
          <button
            onClick={onNavigateToTickets}
            className="h-11 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs transition-colors flex items-center justify-center gap-1 cursor-pointer"
          >
            View Active Tickets <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};
