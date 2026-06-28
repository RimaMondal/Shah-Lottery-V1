import React, { useState } from 'react';
import { ArrowLeft, HelpCircle, ChevronDown, ChevronUp, Search } from 'lucide-react';
import { SystemSettings } from '../db';

interface FaqViewProps {
  onBack: () => void;
  settings: SystemSettings;
}

export const FaqView: React.FC<FaqViewProps> = ({ onBack, settings }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "How do I purchase a lottery ticket?",
      a: "Select your desired lottery from the 'Lotteries' listing, choose your preferred Series prefix and state draw date, pick your favorite lucky digit numbers from the interactive selection grid, and proceed to the cart. Complete the payment booking, upload your transfer screenshot, and once confirmed by the system admin, your legal ticket stubs will instantly appear under the 'My Tickets' dashboard."
    },
    {
      q: "Are the lottery draws official and government regulated?",
      a: "Yes. All draws hosted on Shah Lottery are directly conducted and supervised by State Lottery Directorates of respective state governments (including Mizoram and Goa) in compliance with the Lotteries (Regulation) Act, 1998. The results are fully certified, tamper-proof, and announced transparently."
    },
    {
      q: "How can I verify if I won a prize?",
      a: "Navigate to the 'Results' section in the top navbar to search for matching winning ticket numbers or view full certified PDFs of the official government announcements. Additionally, if you win, our system will flag your ticket with a 'Winner' status badge inside your personal 'My Tickets' cabinet."
    },
    {
      q: "How do I claim my winning prize amount?",
      a: "For prizes under ₹10,000, payouts are credited immediately to your digital wallet or bank. For jackpot and higher tier prizes, click the Mizoram or Goa Claim Form download link in our website footer. Print the form, fill in the required affidavit and bank details, attach your winning digital receipt stub with identity proofs, and mail or submit it physically to the respective State Lottery Directorate."
    },
    {
      q: "What states are eligible to purchase tickets?",
      a: "In compliance with state regulations, tickets are only open to players residing in Indian states where state lotteries are officially approved by law, including Mizoram, Goa, West Bengal, Maharashtra, Kerala, Sikkim, Punjab, Nagaland, and Meghalaya."
    },
    {
      q: "What is the physical office address of Shah Lottery?",
      a: "Our certified physical retail and compliance office is located at Bara Bazaar, Old Delhi, Delhi - 110006. For cash-on-counter reservations and ticket validations, you can drop by between 10:00 AM and 7:00 PM on all government working days."
    },
    {
      q: "Can I cancel my ticket or get a refund?",
      a: "As per rules of the State Lottery Directorates, tickets once allocated and entered into the draw queue cannot be cancelled or refunded under any circumstances. Please verify your selected series and numbers carefully before checkout."
    }
  ];

  const filteredFaqs = faqs.filter(faq => 
    faq.q.toLowerCase().includes(searchTerm.toLowerCase()) || 
    faq.a.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex-1 bg-slate-50 min-h-screen py-10" id="faq-view-container">
      <div className="max-w-3xl mx-auto px-4">
        {/* Back Button */}
        <button 
          onClick={onBack}
          className="group flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-indigo-600 transition-colors mb-8 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> 
          Back to Home
        </button>

        {/* FAQ Header Block */}
        <div className="text-center space-y-4 mb-10">
          <div className="w-16 h-16 bg-indigo-50 border border-indigo-100 rounded-2xl flex items-center justify-center text-indigo-600 mx-auto shadow-sm">
            <HelpCircle className="w-8 h-8" />
          </div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">
            Frequently Asked Questions
          </h1>
          <p className="text-sm text-slate-500 max-w-lg mx-auto">
            Got queries about drawings, claims, or registration? Find immediate, certified answers inside our official help repository.
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative mb-8 max-w-md mx-auto">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search FAQs (e.g. 'claims', 'prizes')..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full text-xs h-11 pl-10 pr-4 bg-white border border-slate-200 rounded-xl font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 shadow-sm transition-colors"
          />
        </div>

        {/* FAQ Accordeon */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
          {filteredFaqs.length > 0 ? (
            <div className="divide-y divide-slate-100">
              {filteredFaqs.map((faq, index) => {
                const isOpen = expandedIndex === index;
                return (
                  <div key={index} className="py-4 first:pt-0 last:pb-0">
                    <button
                      onClick={() => setExpandedIndex(isOpen ? null : index)}
                      className="w-full flex items-center justify-between text-left gap-4 font-bold text-slate-800 hover:text-indigo-600 transition-colors py-1 cursor-pointer"
                    >
                      <span className="text-sm md:text-base tracking-tight">{faq.q}</span>
                      {isOpen ? (
                        <ChevronUp className="w-5 h-5 text-indigo-500 shrink-0" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />
                      )}
                    </button>
                    {isOpen && (
                      <div className="mt-3 text-xs md:text-sm text-slate-500 leading-relaxed pl-1 animate-fade-down">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-10 text-sm text-slate-400 font-medium">
              No matching questions found. Try searching for other terms or contact our live counter.
            </div>
          )}
        </div>

        {/* Helpdesk Notice */}
        <div className="mt-10 bg-indigo-50/50 border border-indigo-100 rounded-2xl p-6 text-center space-y-3">
          <h3 className="text-sm font-bold text-indigo-900">Still have questions?</h3>
          <p className="text-xs text-indigo-700/80 leading-normal max-w-md mx-auto">
            Our state lottery support desk is open from 10:00 AM to 7:00 PM for verification queries and direct prize payout procedures.
          </p>
          <div className="text-xs font-bold text-slate-800">
            Contact Support: <span className="text-indigo-600">{settings.supportNumber || '+91 98765 43210'}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
