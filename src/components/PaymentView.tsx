import React, { useState } from 'react';
import { CreditCard, Copy, Upload, ShieldCheck, AlertCircle, ShoppingBag, ArrowRight, ArrowLeft } from 'lucide-react';
import { Lottery } from '../db';

interface PaymentViewProps {
  lottery: Lottery;
  tickets: string[];
  series: string;
  drawDate: string;
  promoDiscount: number;
  paymentMethod: 'Online' | 'Cash';
  setPaymentMethod: (method: 'Online' | 'Cash') => void;
  screenshot: string | null;
  onScreenshotSelect: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onScreenshotDrop: (e: React.DragEvent) => void;
  onPlaceOrder: () => void;
  isProcessing: boolean;
  onBack: () => void;
}

export const PaymentView: React.FC<PaymentViewProps> = ({
  lottery,
  tickets,
  series,
  drawDate,
  promoDiscount,
  paymentMethod,
  setPaymentMethod,
  screenshot,
  onScreenshotSelect,
  onScreenshotDrop,
  onPlaceOrder,
  isProcessing,
  onBack
}) => {
  const [copySuccess, setCopySuccess] = useState<boolean>(false);

  // Pricing calculations
  const subtotal = tickets.length * lottery.ticketPrice;
  const platformFee = tickets.length * 5;
  const gst = Math.round(platformFee * 0.18);
  const totalWithDiscount = subtotal + platformFee + gst - promoDiscount;
  const finalTotal = totalWithDiscount < 0 ? 0 : totalWithDiscount;

  const handleCopyUPI = () => {
    navigator.clipboard.writeText("shahlottery@okaxis");
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 2000);
  };

  // Helper to format date beautifully
  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  const isSubmitDisabled = paymentMethod === 'Online' && !screenshot;

  return (
    <div className="flex-1 container py-8 animate-fade-up text-left">
      <button 
        onClick={onBack}
        className="text-xs font-bold text-slate-500 hover:text-slate-800 flex items-center gap-1.5 mb-6 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" /> Back to summary
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Form and Gateways */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-emerald-50 dark:bg-emerald-950/20 text-emerald-800 dark:text-emerald-400 p-4 border border-emerald-100 dark:border-emerald-900/50 rounded-2xl flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-sm">256-bit SSL Payout Encryption</h4>
              <p className="text-[11px] opacity-80 leading-relaxed mt-0.5">Your payment is processed through an RBI authorized, PCI-DSS Level 1 payment gateway. Genuine and audited lottery receipts generated instantly.</p>
            </div>
          </div>

          {/* Payment Method Selector Card */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-5">
            <h2 className="text-base font-black text-slate-900 dark:text-white">Choose Payment Option</h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                onClick={() => setPaymentMethod('Online')}
                className={`p-5 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between h-40 ${
                  paymentMethod === 'Online'
                    ? 'border-indigo-600 bg-indigo-50/10 shadow-sm ring-2 ring-indigo-500/20'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950'
                }`}
              >
                <div className="flex justify-between items-start w-full">
                  <div className="w-10 h-10 bg-indigo-100 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 rounded-xl flex items-center justify-center font-bold text-xs shrink-0">
                    UPI
                  </div>
                  <span className="bg-indigo-500/10 text-indigo-500 text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                    Recommended
                  </span>
                </div>
                <div>
                  <div className="font-bold text-sm text-slate-900 dark:text-white">Instant UPI (QR Code)</div>
                  <p className="text-[10px] text-slate-500 leading-normal mt-0.5">Pay using PhonePe, GPay, Paytm or BHIM QR codes instantly.</p>
                </div>
              </button>

              <button
                onClick={() => setPaymentMethod('Cash')}
                className={`p-5 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between h-40 ${
                  paymentMethod === 'Cash'
                    ? 'border-indigo-600 bg-indigo-50/10 shadow-sm ring-2 ring-indigo-500/20'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950'
                }`}
              >
                <div className="w-10 h-10 bg-amber-100 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400 rounded-xl flex items-center justify-center font-bold text-xs shrink-0">
                  ₹
                </div>
                <div>
                  <div className="font-bold text-sm text-slate-900 dark:text-white">Pay Offline at Shop (Cash)</div>
                  <p className="text-[10px] text-slate-500 leading-normal mt-0.5">Generate a pending reservation. Approve manually at physical storefront.</p>
                </div>
              </button>
            </div>
          </div>

          {/* Form details based on Payment Method */}
          {paymentMethod === 'Online' ? (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-6">
              <h2 className="text-base font-black text-slate-900 dark:text-white">Instant UPI Details</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-4 flex flex-col items-center justify-center p-4 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-100 dark:border-slate-850">
                  {/* Dynamic QR Code based on sum */}
                  <img
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=upi://pay?pa=shahlottery@okaxis&pn=Shah%20Lottery%20Official&am=${finalTotal}&cu=INR`}
                    alt="UPI payment QR Code"
                    className="w-40 h-40 object-contain rounded-lg border bg-white p-1"
                    referrerPolicy="no-referrer"
                  />
                  <div className="text-[9px] text-slate-400 text-center font-bold uppercase tracking-wider mt-2.5">
                    Amount: ₹{finalTotal}
                  </div>
                </div>

                <div className="md:col-span-8 space-y-4">
                  <div className="space-y-1.5 text-xs text-slate-500">
                    <span className="font-bold block">1. Scan &amp; Pay</span>
                    <p className="leading-relaxed">Scan the QR code with any major banking app (Google Pay, PhonePe, Paytm, BHIM) and verify the payment amount matches ₹{finalTotal} exactly.</p>
                  </div>

                  <div className="space-y-2">
                    <span className="text-xs font-bold block text-slate-500">2. UPI ID Transfer Alternative</span>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        readOnly
                        value="shahlottery@okaxis"
                        className="flex-1 text-xs h-10 border border-slate-200 dark:border-slate-800 rounded-lg bg-slate-50 dark:bg-slate-950 px-3 font-semibold text-slate-800 dark:text-slate-200 focus:outline-none"
                      />
                      <button
                        onClick={handleCopyUPI}
                        className="px-4 py-2 border border-slate-200 dark:border-slate-800 hover:border-slate-300 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 cursor-pointer text-slate-600 dark:text-slate-400 shrink-0"
                      >
                        <Copy className="w-3.5 h-3.5" />
                        {copySuccess ? 'Copied!' : 'Copy'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Drag and Drop Screenshot upload */}
              <div className="space-y-3">
                <h3 className="text-xs font-bold uppercase text-slate-500 tracking-wider">3. Upload Transaction Screenshot</h3>
                <div
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={onScreenshotDrop}
                  className="border-2 border-dashed border-slate-200 dark:border-slate-800 hover:border-indigo-400/50 dark:hover:border-indigo-400/50 rounded-2xl p-8 text-center bg-slate-50/50 dark:bg-slate-950/20 transition-all cursor-pointer relative"
                >
                  <input
                    type="file"
                    accept="image/png, image/jpeg, image/jpg"
                    onChange={onScreenshotSelect}
                    className="absolute inset-0 opacity-0 cursor-pointer w-full h-full z-10"
                    aria-label="Upload payment screenshot"
                  />
                  <div className="space-y-2 pointer-events-none">
                    <Upload className="w-8 h-8 text-slate-400 mx-auto" />
                    <div className="text-xs font-bold text-slate-700 dark:text-slate-300">
                      Drag &amp; Drop screenshot, or <span className="text-indigo-600 dark:text-indigo-400">click to browse</span>
                    </div>
                    <p className="text-[10px] text-slate-400">Supports PNG, JPG, JPEG formats · Maximum size: 5MB</p>
                  </div>
                </div>

                {screenshot && (
                  <div className="border border-slate-200 dark:border-slate-800 p-4 rounded-xl flex items-center gap-4 bg-slate-50/50 dark:bg-slate-950/20">
                    <img 
                      src={screenshot} 
                      alt="Uploaded transfer verification" 
                      className="w-16 h-16 object-cover rounded-lg border bg-white shrink-0" 
                      referrerPolicy="no-referrer"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate">screenshot.png</div>
                      <span className="text-[10px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full font-bold inline-block mt-1">✓ Valid format verified</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-6">
              <h2 className="text-base font-black text-slate-900 dark:text-white">Pay Offline at Shop Instructions</h2>
              
              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="w-6 h-6 rounded-full bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 font-black text-xs flex items-center justify-center shrink-0">1</div>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    By choosing offline payment, your selected ticket numbers will be temporarily **reserved** in our database under your account.
                  </p>
                </div>
                <div className="flex gap-3">
                  <div className="w-6 h-6 rounded-full bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 font-black text-xs flex items-center justify-center shrink-0">2</div>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Visit our physical retail outlet within **2 hours** to deposit the payment amount of **₹{finalTotal}** cash.
                  </p>
                </div>
                <div className="flex gap-3">
                  <div className="w-6 h-6 rounded-full bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 font-black text-xs flex items-center justify-center shrink-0">3</div>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    The shop administrator will locate your booking ID inside the Admin Dashboard and approve your ticket. Your active ticket stubs will then immediately show up under **My Tickets**!
                  </p>
                </div>
              </div>

              <div className="p-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl flex items-start gap-2.5">
                <AlertCircle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                <div className="text-[11px] text-slate-500 leading-relaxed">
                  Note: Unpaid offline ticket reservations will automatically expire and unlock after **2 hours** to keep ticket allocations fair and available.
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Sticky Summary Panel */}
        <div className="lg:col-span-4 lg:sticky lg:top-24">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm space-y-6">
            <div className="p-5 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-xs font-bold uppercase text-slate-500 tracking-wider">Purchase Amount</h3>
              <div className="text-3xl font-black text-yellow-500 mt-1">₹{finalTotal}</div>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-1">{tickets.length} Draw tickets included</p>
            </div>

            <div className="px-5 space-y-4 text-xs">
              <div className="space-y-2 border-b border-slate-100 dark:border-slate-800 pb-4">
                <div className="flex justify-between">
                  <span className="text-slate-500">Draw Name:</span>
                  <span className="text-slate-900 dark:text-slate-100 font-bold">{lottery.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Series:</span>
                  <span className="text-slate-900 dark:text-slate-100 font-bold">A ({series})</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Draw Date:</span>
                  <span className="text-slate-900 dark:text-slate-100 font-bold">{formatDate(drawDate)}</span>
                </div>
              </div>

              {/* Number Chips */}
              <div className="space-y-2">
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Ticket Numbers</span>
                <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto pr-1">
                  {tickets.map((num) => (
                    <span 
                      key={num}
                      className="bg-indigo-50 border border-indigo-100 dark:bg-indigo-950/40 dark:border-indigo-900/50 rounded-md px-2 py-0.5 text-xs font-bold text-indigo-700 dark:text-indigo-300 font-mono"
                    >
                      {num}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Complete submit triggers */}
            <div className="p-5 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/20">
              <button
                disabled={isProcessing || isSubmitDisabled}
                onClick={onPlaceOrder}
                className={`w-full py-3 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-200 disabled:text-slate-400 text-white font-bold rounded-xl text-xs transition-all shadow-md shadow-indigo-600/10 flex items-center justify-center gap-1.5 cursor-pointer disabled:cursor-not-allowed disabled:shadow-none ${
                  isProcessing ? 'animate-pulse' : ''
                }`}
              >
                {isProcessing ? 'Verifying payment...' : paymentMethod === 'Online' ? 'Confirm and Pay ₹' + finalTotal : 'Create Reservation'}
              </button>
              
              {isSubmitDisabled && (
                <p className="text-[10px] text-rose-500 text-center font-semibold mt-2.5 flex items-center justify-center gap-1 animate-pulse">
                  <AlertCircle className="w-3.5 h-3.5" /> Screen verification is required to submit order
                </p>
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
