import React from 'react';
import { ArrowLeft, ArrowRight, Percent, ShoppingBag, Ticket, Trash2 } from 'lucide-react';
import { Lottery } from '../db';

interface CartViewProps {
  lottery: Lottery;
  tickets: string[];
  series: string;
  drawDate: string;
  promoCode: string;
  setPromoCode: (code: string) => void;
  onApplyPromo: () => void;
  promoDiscount: number;
  onProceed: () => void;
  onBack: () => void;
  onRemoveTicket: (ticket: string) => void;
}

export const CartView: React.FC<CartViewProps> = ({
  lottery,
  tickets,
  series,
  drawDate,
  promoCode,
  setPromoCode,
  onApplyPromo,
  promoDiscount,
  onProceed,
  onBack,
  onRemoveTicket
}) => {
  const ticketPrice = lottery.ticketPrice;
  const subtotal = tickets.length * ticketPrice;
  const platformFee = tickets.length * 5;
  const gst = Math.round(platformFee * 0.18);
  const totalAmount = subtotal + platformFee + gst - promoDiscount;
  const finalTotal = totalAmount < 0 ? 0 : totalAmount;

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  return (
    <div className="flex-1 container py-8 animate-fade-up text-left">
      <button 
        onClick={onBack}
        className="text-xs font-bold text-slate-500 hover:text-slate-800 flex items-center gap-1.5 mb-6 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Ticket Grid
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Cart Items list */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                <h1 className="text-lg font-black text-slate-900 dark:text-white">Shopping Cart</h1>
              </div>
              <span className="text-xs text-slate-500 font-bold">
                {tickets.length} Ticket{tickets.length > 1 ? 's' : ''} Selected
              </span>
            </div>

            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {tickets.map((num) => (
                <div key={num} className="py-4 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900/50 rounded-xl flex items-center justify-center text-indigo-600 dark:text-indigo-400 font-bold shrink-0">
                      <Ticket className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-400 uppercase tracking-wide">
                        Draw: {formatDate(drawDate)}
                      </div>
                      <div className="text-sm font-black text-slate-800 dark:text-slate-200 font-mono">
                        {num}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="text-xs font-extrabold text-slate-700 dark:text-slate-300">
                      ₹{ticketPrice}
                    </span>
                    <button
                      onClick={() => onRemoveTicket(num)}
                      className="p-2 hover:bg-rose-50 dark:hover:bg-rose-950/20 text-rose-500 hover:text-rose-600 rounded-lg transition-colors cursor-pointer"
                      title="Remove from cart"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Order Summary & Coupon */}
        <div className="lg:col-span-4 space-y-6">
          {/* Promo code card */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-4">
            <h3 className="text-xs font-bold uppercase text-slate-500 tracking-wider">Promotional Discount</h3>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Percent className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Enter Code (e.g. DIWALI25)"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  className="w-full text-xs h-10 border border-slate-200 dark:border-slate-800 rounded-xl bg-slate-50 dark:bg-slate-950 pl-9 pr-3 font-semibold text-slate-800 dark:text-slate-200 focus:outline-none focus:border-indigo-500 transition-colors"
                />
              </div>
              <button
                onClick={onApplyPromo}
                className="px-4 py-2 bg-slate-900 hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 text-white font-bold rounded-xl text-xs transition-colors cursor-pointer"
              >
                Apply
              </button>
            </div>
            {promoDiscount > 0 ? (
              <div className="text-[11px] text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1">
                ✓ Promo applied! ₹{promoDiscount} saved.
              </div>
            ) : (
              <div className="text-[10px] text-slate-400 leading-normal">
                Use coupon <span className="font-bold text-slate-600 dark:text-slate-300">DIWALI25</span> for active ₹50 instant checkout discount.
              </div>
            )}
          </div>

          {/* Pricing Breakdown Card */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-5 shadow-sm">
            <h3 className="text-xs font-bold uppercase text-slate-500 tracking-wider border-b border-slate-100 dark:border-slate-800 pb-3">
              Billing Breakdown
            </h3>

            <div className="space-y-2.5 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-400">Lottery Run Name:</span>
                <span className="font-bold text-slate-800 dark:text-slate-200 truncate max-w-[180px]">{lottery.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Total Tickets ({tickets.length}):</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">₹{subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Platform Handling Fee:</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">₹{platformFee}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">GST (18% on fees):</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">₹{gst}</span>
              </div>
              {promoDiscount > 0 && (
                <div className="flex justify-between text-emerald-600 dark:text-emerald-400">
                  <span>Coupon Discount:</span>
                  <span className="font-bold">-₹{promoDiscount}</span>
                </div>
              )}
              <div className="flex justify-between border-t border-slate-100 dark:border-slate-850 pt-3 font-bold text-slate-800 dark:text-slate-100 text-sm">
                <span>Total Amount:</span>
                <span className="text-indigo-600 dark:text-indigo-400 text-base font-black">
                  ₹{finalTotal}
                </span>
              </div>
            </div>

            <button
              onClick={onProceed}
              disabled={tickets.length === 0}
              className="w-full h-11 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold rounded-xl text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-md shadow-indigo-600/10"
            >
              Proceed to Secure Payment
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
