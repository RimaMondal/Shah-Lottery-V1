import React from 'react';
import { 
  LayoutDashboard, 
  Settings, 
  Calendar, 
  Ticket, 
  Users as UsersIcon, 
  Award, 
  Image as ImageIcon, 
  ShoppingBag,
  ExternalLink,
  ShieldCheck,
  LogOut,
  MessageSquare,
  Globe
} from 'lucide-react';

interface AdminLayoutProps {
  activeTab: string;
  onChangeTab: (tab: string) => void;
  onExit: () => void;
  children: React.ReactNode;
  lang?: 'en' | 'mr';
  setLang?: (lang: 'en' | 'mr') => void;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({ 
  activeTab, 
  onChangeTab, 
  onExit, 
  children,
  lang = 'en',
  setLang
}) => {
  const sidebarItems = [
    { 
      id: 'dashboard', 
      label: lang === 'mr' ? 'डॅशबोर्ड आकडेवारी' : 'Dashboard Stats', 
      icon: <LayoutDashboard className="w-4 h-4" /> 
    },
    { 
      id: 'lotteries', 
      label: lang === 'mr' ? 'लॉटरी व्यवस्थापन' : 'Manage Lotteries', 
      icon: <Calendar className="w-4 h-4" /> 
    },
    { 
      id: 'bookings', 
      label: lang === 'mr' ? 'ग्राहक बुकिंग्ज' : 'Customer Bookings', 
      icon: <ShoppingBag className="w-4 h-4" /> 
    },
    { 
      id: 'results', 
      label: lang === 'mr' ? 'निकाल अपलोड करा' : 'Upload Results', 
      icon: <ImageIcon className="w-4 h-4" /> 
    },
    { 
      id: 'winners', 
      label: lang === 'mr' ? 'विजेते फलक' : 'Winners board', 
      icon: <Award className="w-4 h-4" /> 
    },
    { 
      id: 'users', 
      label: lang === 'mr' ? 'वापरकर्ते शोधा' : 'Search Users', 
      icon: <UsersIcon className="w-4 h-4" /> 
    },
    { 
      id: 'feedback', 
      label: lang === 'mr' ? 'अभिप्राय व्यवस्थापन' : 'Manage Feedback', 
      icon: <MessageSquare className="w-4 h-4" /> 
    },
    { 
      id: 'settings', 
      label: lang === 'mr' ? 'UPI / QR सेटिंग्ज' : 'UPI / QR Settings', 
      icon: <Settings className="w-4 h-4" /> 
    },
  ];

  return (
    <div className="min-h-screen bg-purple-50 text-slate-800 flex flex-col md:flex-row text-left font-sans" id="admin-dashboard-container">
      {/* Sidebar navigation */}
      <aside className="w-full md:w-64 bg-purple-100 border-r border-purple-200 flex flex-col shrink-0">
        {/* Brand bar */}
        <div className="p-5 border-b border-purple-200 bg-purple-100 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-purple-600/10 border border-purple-600/20 rounded-lg flex items-center justify-center font-bold text-purple-700">
              SL
            </div>
            <div>
              <div className="text-purple-900 font-black text-sm tracking-tight leading-none">
                {lang === 'mr' ? 'शाह अॅडमिन' : 'Shah Admin'}
              </div>
              <span className="text-[9px] text-purple-600 font-bold uppercase tracking-widest leading-none">
                {lang === 'mr' ? 'नियंत्रण कक्ष' : 'Control Panel'}
              </span>
            </div>
          </div>
          <span className="bg-emerald-100 text-emerald-800 border border-emerald-200 text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
            {lang === 'mr' ? 'लाईव्ह' : 'Live'}
          </span>
        </div>

        {/* Navigation list */}
        <nav className="flex-1 p-4 space-y-1">
          <div className="text-[9px] text-purple-500 font-black uppercase tracking-widest px-3 mb-2">
            {lang === 'mr' ? 'नेव्हिगेशन' : 'Navigation'}
          </div>
          {sidebarItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onChangeTab(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-purple-600 text-white shadow-md shadow-purple-600/10'
                    : 'text-purple-700 hover:text-purple-900 hover:bg-purple-200/50'
                }`}
              >
                {item.icon}
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Admin Footer / Exit */}
        <div className="p-4 border-t border-purple-200 space-y-2">
          <button
            onClick={onExit}
            className="w-full flex items-center justify-center gap-2 px-3 py-2.5 bg-white hover:bg-purple-50 border border-purple-200 hover:border-purple-300 text-purple-700 font-bold rounded-xl text-xs transition-colors cursor-pointer"
          >
            <ExternalLink className="w-4 h-4" />
            {lang === 'mr' ? 'अॅडमिन पॅनेलमधून बाहेर पडा' : 'Exit Admin Panel'}
          </button>
        </div>
      </aside>

      {/* Main workspace container */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Workspace Topbar header */}
        <header className="h-16 border-b border-purple-200 bg-white flex items-center justify-between px-6 md:px-8">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 text-xs text-purple-700 font-semibold bg-purple-50 px-3 py-1.5 rounded-full border border-purple-100">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              {lang === 'mr' ? 'सुरक्षित रूट सत्र सक्षम' : 'Secure Root Session Enabled'}
            </span>
          </div>

          <div className="flex items-center gap-4">
            {/* Language Selector Dropdown inside Header */}
            {setLang && (
              <div className="flex items-center gap-1.5 bg-purple-50 border border-purple-200 rounded-lg px-2 py-1">
                <Globe className="w-3.5 h-3.5 text-purple-600" />
                <select
                  value={lang}
                  onChange={(e) => setLang(e.target.value as 'en' | 'mr')}
                  className="bg-transparent text-xs font-bold text-purple-900 focus:outline-none cursor-pointer"
                >
                  <option value="en">English</option>
                  <option value="mr">मराठी</option>
                </select>
              </div>
            )}

            <div className="hidden sm:block text-right">
              <div className="text-xs font-bold text-purple-900">
                {lang === 'mr' ? 'सिस्टम प्रशासक' : 'System Administrator'}
              </div>
              <div className="text-[10px] text-purple-600">root@shahlottery.com</div>
            </div>
            <div className="w-8 h-8 rounded-full bg-purple-100 border border-purple-200 flex items-center justify-center font-bold text-xs text-purple-750">
              SA
            </div>
          </div>
        </header>

        {/* Core content slot */}
        <main className="flex-1 overflow-y-auto p-1 sm:p-6 md:p-8 bg-purple-50" id="admin-workspace-scrollable">
          {children}
        </main>
      </div>
    </div>
  );
};
