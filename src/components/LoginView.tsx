import React from 'react';
import { ShieldCheck, Mail, Sparkles } from 'lucide-react';

interface LoginViewProps {
  onGoogleSignIn: () => void;
}

export const LoginView: React.FC<LoginViewProps> = ({ onGoogleSignIn }) => {
  return (
    <div className="flex-1 container py-16 flex items-center justify-center animate-fade-up">
      <div className="max-w-md w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 shadow-xl text-center space-y-6">
        
        {/* Brand visual header */}
        <div className="space-y-2">
          <div className="w-12 h-12 bg-indigo-500/10 border border-indigo-500/20 rounded-2xl flex items-center justify-center mx-auto text-indigo-600 dark:text-indigo-400 font-black text-xl">
            SL
          </div>
          <h2 className="text-xl font-black text-slate-900 dark:text-white">Sign In to Your Account</h2>
          <p className="text-xs text-slate-500">Connect instantly with Google for secured ticket purchases and prize claims.</p>
        </div>

        {/* Benefits bullets list */}
        <div className="bg-slate-50 dark:bg-slate-950 p-4 border border-slate-100 dark:border-slate-850 rounded-2xl text-left space-y-3">
          <div className="flex items-start gap-2.5">
            <span className="w-5 h-5 bg-indigo-100 dark:bg-indigo-950 rounded-full flex items-center justify-center text-indigo-600 dark:text-indigo-400 font-bold text-[10px] shrink-0 mt-0.5">✓</span>
            <div className="text-[11px] text-slate-500 leading-relaxed font-semibold">Instant digital ticket delivery to your inbox</div>
          </div>
          <div className="flex items-start gap-2.5">
            <span className="w-5 h-5 bg-indigo-100 dark:bg-indigo-950 rounded-full flex items-center justify-center text-indigo-600 dark:text-indigo-400 font-bold text-[10px] shrink-0 mt-0.5">✓</span>
            <div className="text-[11px] text-slate-500 leading-relaxed font-semibold">Direct claim notifications &amp; direct UPI payouts</div>
          </div>
          <div className="flex items-start gap-2.5">
            <span className="w-5 h-5 bg-indigo-100 dark:bg-indigo-950 rounded-full flex items-center justify-center text-indigo-600 dark:text-indigo-400 font-bold text-[10px] shrink-0 mt-0.5">✓</span>
            <div className="text-[11px] text-slate-500 leading-relaxed font-semibold">View and track all past draw ticket histories</div>
          </div>
        </div>

        {/* Core Google Sign In trigger */}
        <button
          onClick={onGoogleSignIn}
          className="w-full h-12 bg-slate-950 hover:bg-slate-900 dark:bg-slate-800 dark:hover:bg-slate-700 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2.5 shadow-md transition-all cursor-pointer"
        >
          {/* Custom vector representation of Google G mark */}
          <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="currentColor">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.18 1-.78 1.85-1.63 2.42v2.77h2.64c1.55-1.42 2.44-3.51 2.44-6.2z" fill="#4285F4" />
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.85z" fill="#FBBC05" />
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.85c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
          </svg>
          Continue with Google
        </button>

        <div className="flex items-center gap-1.5 text-[10px] text-slate-400 justify-center font-bold">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
          Secured with Google Cloud Security verification
        </div>

      </div>
    </div>
  );
};
