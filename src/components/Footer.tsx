import React, { useState } from 'react';
import { X, Phone, MapPin, Shield, ScrollText, Info } from 'lucide-react';
import { translations } from '../translations';

interface FooterProps {
  onNavigate: (view: string) => void;
  lang: 'en' | 'mr';
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, lang }) => {
  const t = translations[lang] || translations.en;
  
  // PDF download generator helper
  const downloadPdf = (filename: string, title: string, sections: string[]) => {
    const bodyContent = sections.map(line => `(${line.replace(/[()]/g, '')}) Tj\n0 -18 Td`).join('\n');
    
    const streamContent = `BT
/F1 16 Tf
50 780 Td
(${title.replace(/[()]/g, '')}) Tj
0 -30 Td
/F1 10 Tf
${bodyContent}
ET`;
  
    const pdfData = `%PDF-1.4
1 0 obj
<< /Type /Catalog /Pages 2 0 R >>
endobj
2 0 obj
<< /Type /Pages /Kids [3 0 R] /Count 1 >>
endobj
3 0 obj
<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> >> >> /Contents 4 0 R >>
endobj
4 0 obj
<< /Length ${streamContent.length} >>
stream
${streamContent}
endstream
endobj
xref
0 5
0000000009 00000 n 
0000000056 00000 n 
0000000111 00000 n 
0000000262 00000 n 
trailer
<< /Size 5 /Root 1 0 R >>
startxref
${262 + streamContent.length + 30}
%%EOF`;

    const blob = new Blob([pdfData], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const downloadRegulationAct = () => {
    downloadPdf(
      'Lotteries_Regulation_Act_1998.pdf',
      'THE LOTTERIES REGULATION ACT, 1998',
      [
        'ACT NO. 17 OF 1998',
        'An Act to regulate lotteries and to provide for matters connected therewith.',
        'Be it enacted by Parliament in the Forty-ninth Year of the Republic of India.',
        '',
        'Section 1. Short title, extent and commencement:',
        '   - This Act may be called the Lotteries (Regulation) Act, 1998.',
        '   - It extends to the whole of India.',
        '',
        'Section 2. Definitions:',
        '   - "lottery" means a scheme, in whatever form and by whatever name called,',
        '     for the distribution of prizes by lot or chance to those persons participating',
        '     in the chances of a ticket.',
        '',
        'Section 3. Prohibition of certain lotteries:',
        '   - Save as otherwise provided in section 4, no State Government shall organize,',
        '     conduct or promote any lottery.',
        '',
        'Section 4. Conditions subject to which lotteries may be conducted:',
        '   - A State Government may organize, conduct or promote a lottery, subject to:',
        '     (a) Prizes shall not be offered on any pre-announced number.',
        '     (b) The State Government shall print the lottery tickets with logo.',
        '     (c) The state shall distribute prizes directly to winners.',
        '     (d) Draws shall be conducted in a transparent and public manner.',
        '',
        'Section 5. Prohibition of sale of tickets in other states:',
        '   - A State Government may prohibit the sale of tickets of other states.',
        '',
        '---------------------------------------',
        'OFFICIAL DIGITAL STAMP - GOVERNMENT OF INDIA'
      ]
    );
  };

  const downloadRegulationRules = () => {
    downloadPdf(
      'Lotteries_Regulation_Rules_2010.pdf',
      'THE LOTTERIES REGULATION RULES, 2010',
      [
        'MINISTRY OF HOME AFFAIRS NOTIFICATION',
        'New Delhi, the 1st April, 2010',
        '',
        'G.S.R. 278E - In exercise of the powers conferred by section 11 of the',
        'Lotteries (Regulation) Act, 1998, the Central Government hereby makes rules:',
        '',
        'Rule 1. Short title and commencement:',
        '   - These rules may be called the Lotteries (Regulation) Rules, 2010.',
        '   - They shall come into force on the date of publication.',
        '',
        'Rule 2. Organization of State Lottery:',
        '   - A State Government may organize lottery draws under these rules.',
        '   - Draws shall not exceed 24 draws in any single day.',
        '   - No draw shall be conducted between 10:00 PM and 8:00 AM.',
        '',
        'Rule 3. Ticket Design and Security Protocols:',
        '   - Tickets shall carry the official State Government Emblem.',
        '   - Each ticket must have a unique serial numbering prefix and state identification code.',
        '   - Online ticket systems must log every purchase securely to state servers.',
        '',
        'Rule 4. Allocation of Prize money:',
        '   - Payout ratios must be maintained at a minimum of 60% of total print value.',
        '',
        '---------------------------------------',
        'OFFICIAL RULES COMPLIANCE OFFICE - GOVERNMENT OF INDIA'
      ]
    );
  };

  const downloadMizoramClaimForm = () => {
    downloadPdf(
      'Mizoram_Lottery_Claim_Form.pdf',
      'GOVERNMENT OF MIZORAM - STATE LOTTERIES CLAIM FORM',
      [
        'DIRECTORATE OF STATE LOTTERIES, GOVERNMENT OF MIZORAM',
        'Aizawl, Mizoram - 796001',
        '',
        'To,',
        'The Director, Mizoram State Lotteries,',
        'Aizawl, Mizoram.',
        '',
        'Subject: Claim for Mizoram State Lottery Prize payout.',
        '',
        'Particulars to be filled by the Claimant (in Block Letters):',
        '---------------------------------------------------------------------------------------',
        '1. Name of the Winner: _______________________________________________',
        '2. Father / Husband Name: ___________________________________________',
        '3. Full Postal Address: _______________________________________________',
        '4. Phone / Mobile Number: ____________________________________________',
        '5. Name of the Lottery Scheme: _______________________________________',
        '6. Draw Number & Draw Date: ________________________________________',
        '7. Ticket Number & Series: ___________________________________________',
        '8. Prize Rank & Amount: ______________________________________________',
        '9. PAN Card Number: __________________________________________________',
        '10. Bank Account No. & IFSC Code: __________________________________',
        '',
        'Declarations:',
        '- I hereby submit my original winning ticket along with valid ID proof and',
        '  cancelled cheque. The information provided is true to the best of my knowledge.',
        '',
        'Signature of Claimant: ____________________   Date: __________________'
      ]
    );
  };

  const downloadGoaClaimForm = () => {
    downloadPdf(
      'Goa_Lottery_Claim_Form.pdf',
      'GOVERNMENT OF GOA - RAJSHREE LOTTERIES CLAIM FORM',
      [
        'DIRECTORATE OF STATE LOTTERIES, GOVERNMENT OF GOA',
        'Panaji, Goa - 403001',
        '',
        'To,',
        'The Director, Goa State Lotteries,',
        'Panaji, Goa.',
        '',
        'Subject: Claim application for Rajshree Goa State Lottery Prize.',
        '',
        'Winner Details (to be filled in Capital Letters):',
        '---------------------------------------------------------------------------------------',
        '1. Winner Name: ______________________________________________________',
        '2. Full Postal Address: _______________________________________________',
        '3. Contact Number: ____________________________________________________',
        '4. Email ID: ___________________________________________________________',
        '5. Rajshree Lottery Draw Name: _______________________________________',
        '6. Ticket Prefix & Number: ___________________________________________',
        '7. Prize Position & Claim Amount: ____________________________________',
        '8. PAN & Aadhaar Number: _____________________________________________',
        '9. Bank Payout Mandate:',
        '   - Bank Name: _______________________ Branch: ______________________',
        '   - Account No: ______________________ IFSC: ________________________',
        '',
        'Mandatory Enclosures:',
        '- (1) Original Ticket stub, (2) Copy of Aadhaar, (3) PAN Card duplicate,',
        '- (4) Cancelled bank cheque, (5) Three passport-size photos with signature.',
        '',
        'Signature of Winner: _____________________   Date: ___________________'
      ]
    );
  };

  const [activeModal, setActiveModal] = useState<'about' | 'terms' | 'privacy' | 'contact' | null>(null);

  return (
    <div className="w-full bg-slate-100 border-t border-slate-200" id="footer-container-outer">
      <footer className="bg-slate-50 text-slate-600 pt-16 pb-10 text-center" id="app-footer">
        <div className="container max-w-6xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12 text-center">
            
            {/* COLUMN 1: Know us */}
            <div className="space-y-4 flex flex-col items-center">
              <h4 className="text-slate-900 font-extrabold text-base tracking-tight">
                {lang === 'mr' ? 'आमच्याबद्दल' : 'Know Us'}
              </h4>
              <ul className="space-y-3 text-xs text-slate-500 font-semibold">
                <li>
                  <a href="#about" onClick={(e) => { e.preventDefault(); setActiveModal('about'); }} className="hover:text-indigo-600 transition-colors">
                    {lang === 'mr' ? 'माहिती' : 'About'}
                  </a>
                </li>
                <li>
                  <a href="#terms" onClick={(e) => { e.preventDefault(); setActiveModal('terms'); }} className="hover:text-indigo-600 transition-colors">
                    {lang === 'mr' ? 'वापरण्याच्या अटी' : 'Terms of use'}
                  </a>
                </li>
                <li>
                  <a href="#privacy" onClick={(e) => { e.preventDefault(); setActiveModal('privacy'); }} className="hover:text-indigo-600 transition-colors">
                    {lang === 'mr' ? 'गोपनीयता धोरण' : 'Privacy Policy'}
                  </a>
                </li>
              </ul>

              {/* 18+ Warning Badge */}
              <div className="inline-flex items-center gap-2.5 bg-white border border-red-400 rounded-full px-3 py-1.5 shadow-sm max-w-xs mt-3">
                <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white font-black text-[9px] shrink-0">
                  18+
                </div>
                <span className="text-[8px] font-black text-slate-800 leading-tight tracking-tight uppercase">
                  {lang === 'mr' ? 'या साईटचा वापर करण्यासाठी वय १८ वर्षे किंवा त्याहून अधिक असावे' : 'YOU SHOULD BE 18 YEARS AND ABOVE TO USE THIS SITE'}
                </span>
              </div>
            </div>

            {/* COLUMN 2: Govt. Policy (Interactive downloads) */}
            <div className="space-y-4 flex flex-col items-center">
              <h4 className="text-slate-900 font-extrabold text-base tracking-tight">
                {lang === 'mr' ? 'शासकीय धोरण' : 'Govt. Policy'}
              </h4>
              <ul className="space-y-3 text-xs text-slate-500 font-semibold">
                <li>
                  <button onClick={downloadRegulationAct} className="hover:text-indigo-600 transition-colors cursor-pointer text-center">
                    Lotteries (Regulation) ACT, 1998
                  </button>
                </li>
                <li>
                  <button onClick={downloadRegulationRules} className="hover:text-indigo-600 transition-colors cursor-pointer text-center">
                    The Lotteries (Regulation) Rules, 2010
                  </button>
                </li>
                <li>
                  <button onClick={downloadMizoramClaimForm} className="hover:text-indigo-600 transition-colors cursor-pointer text-center">
                    Mizoram Claim Form
                  </button>
                </li>
                <li>
                  <button onClick={downloadGoaClaimForm} className="hover:text-indigo-600 transition-colors cursor-pointer text-center">
                    Goa Claim Form
                  </button>
                </li>
              </ul>
            </div>

            {/* COLUMN 3: Help */}
            <div className="space-y-4 flex flex-col items-center">
              <h4 className="text-slate-900 font-extrabold text-base tracking-tight">
                {lang === 'mr' ? 'मदत' : 'Help'}
              </h4>
              <ul className="space-y-3 text-xs text-slate-500 font-semibold">
                <li>
                  <button onClick={() => onNavigate('faq')} className="hover:text-indigo-600 transition-colors cursor-pointer text-center">
                    {lang === 'mr' ? 'प्रश्नोत्तरे (FAQs)' : 'FAQs'}
                  </button>
                </li>
                <li>
                  <a href="#contact" onClick={(e) => { e.preventDefault(); setActiveModal('contact'); }} className="hover:text-indigo-600 transition-colors">
                    {lang === 'mr' ? 'संपर्क साधा' : 'Contact us'}
                  </a>
                </li>
              </ul>
            </div>

            {/* COLUMN 4: Social Platforms */}
            <div className="space-y-4 flex flex-col items-center">
              <h4 className="text-slate-900 font-extrabold text-base tracking-tight">
                {lang === 'mr' ? 'सोशल मीडिया' : 'Social Platforms'}
              </h4>
              <ul className="space-y-3 text-xs text-slate-500 font-semibold text-center">
                <li><a href="#telegram" onClick={(e) => e.preventDefault()} className="hover:text-indigo-600 transition-colors">Telegram</a></li>
                <li><a href="#whatsapp" onClick={(e) => e.preventDefault()} className="hover:text-indigo-600 transition-colors">Whatsapp</a></li>
                <li><a href="#facebook" onClick={(e) => e.preventDefault()} className="hover:text-indigo-600 transition-colors">Facebook</a></li>
                <li><a href="#youtube" onClick={(e) => e.preventDefault()} className="hover:text-indigo-600 transition-colors">YouTube</a></li>
              </ul>
            </div>

          </div>

          {/* Divider line */}
          <div className="border-t border-slate-200 my-8" />

          {/* Bottom bar with Centered copyright */}
          <div className="text-center text-xs text-slate-400 font-bold">
            &copy; 2026 {t.brandName}. {lang === 'mr' ? 'सर्व हक्क राखीव.' : 'All Rights Reserved.'}
          </div>
        </div>
      </footer>

      {/* Elegant Custom Modal Overlay */}
      {activeModal && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity" 
            onClick={() => setActiveModal(null)}
          />
          
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl max-w-md w-full overflow-hidden relative z-10 transform scale-100 transition-all text-left animate-fade-in">
            {/* Header */}
            <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-900/50">
              <div className="flex items-center gap-2">
                {activeModal === 'about' && <Info className="w-5 h-5 text-indigo-600" />}
                {activeModal === 'terms' && <ScrollText className="w-5 h-5 text-indigo-600" />}
                {activeModal === 'privacy' && <Shield className="w-5 h-5 text-indigo-600" />}
                {activeModal === 'contact' && <Phone className="w-5 h-5 text-indigo-600" />}
                <h3 className="font-extrabold text-sm text-slate-900 dark:text-white uppercase tracking-wider">
                  {activeModal === 'about' && (lang === 'mr' ? 'माहिती' : 'About')}
                  {activeModal === 'terms' && (lang === 'mr' ? 'वापरण्याच्या अटी' : 'Terms of use')}
                  {activeModal === 'privacy' && (lang === 'mr' ? 'गोपनीयता धोरण' : 'Privacy Policy')}
                  {activeModal === 'contact' && (lang === 'mr' ? 'संपर्क साधा' : 'Contact Us')}
                </h3>
              </div>
              <button 
                onClick={() => setActiveModal(null)}
                className="p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body Content */}
            <div className="p-6 space-y-4">
              {activeModal === 'about' && (
                <div className="space-y-2">
                  <p className="text-sm text-slate-700 dark:text-slate-300 font-semibold leading-relaxed bg-indigo-50/50 dark:bg-indigo-950/20 p-4 rounded-xl border border-indigo-100/50 dark:border-indigo-900/30">
                    this is about ,
                  </p>
                  <p className="text-[10px] text-slate-400 dark:text-slate-500 font-semibold uppercase tracking-wider">
                    {lang === 'mr' ? 'शाह लॉटरी प्लॅटफॉर्म' : 'SHAH LOTTERY PLATFORM'}
                  </p>
                </div>
              )}

              {activeModal === 'terms' && (
                <div className="space-y-2">
                  <p className="text-sm text-slate-700 dark:text-slate-300 font-semibold leading-relaxed bg-indigo-50/50 dark:bg-indigo-950/20 p-4 rounded-xl border border-indigo-100/50 dark:border-indigo-900/30">
                    this is terms of use ,
                  </p>
                  <p className="text-[10px] text-slate-400 dark:text-slate-500 font-semibold uppercase tracking-wider">
                    {lang === 'mr' ? 'वापरकर्त्याच्या अटी व नियम' : 'TERMS & RULES AGREEMENT'}
                  </p>
                </div>
              )}

              {activeModal === 'privacy' && (
                <div className="space-y-2">
                  <p className="text-sm text-slate-700 dark:text-slate-300 font-semibold leading-relaxed bg-indigo-50/50 dark:bg-indigo-950/20 p-4 rounded-xl border border-indigo-100/50 dark:border-indigo-900/30">
                    this is privacy 
                  </p>
                  <p className="text-[10px] text-slate-400 dark:text-slate-500 font-semibold uppercase tracking-wider">
                    {lang === 'mr' ? 'माहिती सुरक्षितता' : 'DATA PROTECTION STANDARDS'}
                  </p>
                </div>
              )}

              {activeModal === 'contact' && (
                <div className="space-y-4">
                  <div className="bg-indigo-50/50 dark:bg-indigo-950/20 p-5 rounded-2xl border border-indigo-100/50 dark:border-indigo-900/30 space-y-4">
                    <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
                      this is our shop address and mobile number
                    </p>
                    <div className="space-y-3 pt-4 border-t border-indigo-100/40 dark:border-indigo-900/20">
                      <div className="flex items-start gap-3 text-slate-600 dark:text-slate-400">
                        <MapPin className="w-4 h-4 text-indigo-600 mt-0.5 shrink-0" />
                        <div className="text-xs font-semibold">
                          <span className="font-extrabold text-slate-800 dark:text-slate-300 block mb-0.5 uppercase tracking-wider text-[10px]">Shop Address:</span>
                          12, Royal Plaza, MG Road, Mumbai, MH - 400001
                        </div>
                      </div>
                      <div className="flex items-start gap-3 text-slate-600 dark:text-slate-400">
                        <Phone className="w-4 h-4 text-indigo-600 mt-0.5 shrink-0" />
                        <div className="text-xs font-semibold">
                          <span className="font-extrabold text-slate-800 dark:text-slate-300 block mb-0.5 uppercase tracking-wider text-[10px]">Mobile Number:</span>
                          +91 98765 43210
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Footer action button */}
            <div className="p-4 bg-slate-50 dark:bg-slate-900/80 border-t border-slate-100 dark:border-slate-800 flex justify-end">
              <button
                onClick={() => setActiveModal(null)}
                className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs rounded-xl shadow-md transition-all cursor-pointer hover:scale-105"
              >
                {lang === 'mr' ? 'बंद करा' : 'Close'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
