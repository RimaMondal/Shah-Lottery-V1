import React, { useState } from 'react';
import { 
  Lottery, Order, Winner, Result, User, SystemSettings, LocalDatabase 
} from '../db';
import { 
  TrendingUp, Users, Calendar, Award, Settings, Layers, Ticket, 
  DollarSign, Check, X, ShieldAlert, Plus, Edit, Trash, Search, 
  Eye, RefreshCw, Smartphone, Clock, MapPin, Upload, Star 
} from 'lucide-react';

interface AdminPanelProps {
  lotteries: Lottery[];
  orders: Order[];
  winners: Winner[];
  results: Result[];
  users: User[];
  settings: SystemSettings;
  onUpdateLotteries: (lotteries: Lottery[]) => void;
  onUpdateOrders: (orders: Order[]) => void;
  onUpdateWinners: (winners: Winner[]) => void;
  onUpdateResults: (results: Result[]) => void;
  onUpdateUsers: (users: User[]) => void;
  onUpdateSettings: (settings: SystemSettings) => void;
  onShowToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  lotteries, orders, winners, results, users, settings,
  onUpdateLotteries, onUpdateOrders, onUpdateWinners, onUpdateResults, onUpdateUsers, onUpdateSettings,
  onShowToast
}) => {
  const [activeTab, setActiveTab] = useState<'stats' | 'lotteries' | 'orders' | 'results' | 'winners' | 'users' | 'settings'>('stats');

  // Search and state helpers
  const [searchTerm, setSearchTerm] = useState('');
  
  // Lottery form modal state
  const [showLotteryModal, setShowLotteryModal] = useState(false);
  const [editingLottery, setEditingLottery] = useState<Lottery | null>(null);
  const [lotteryForm, setLotteryForm] = useState<Partial<Lottery>>({
    name: '', category: 'daily', firstPrize: '₹10,00,000', drawDate: '2026-06-29', 
    salesCloseTime: '18:30', ticketPrice: 10, status: 'active', description: '',
    series: ['5', '10', '25', '50', '100'], soldCount: 0, totalCount: 5000
  });

  // Winner form state
  const [showWinnerModal, setShowWinnerModal] = useState(false);
  const [winnerForm, setWinnerForm] = useState<Partial<Winner>>({
    winnerName: '', lotteryName: 'Rajshree Evening', prizeAmount: '₹10,00,000', 
    winningDate: '2026-06-28', ticketNumber: '50-11234'
  });

  // Result form state
  const [showResultModal, setShowResultModal] = useState(false);
  const [resultForm, setResultForm] = useState<Partial<Result>>({
    lotteryName: 'Rajshree Evening', drawDate: '2026-06-28', 
    imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80'
  });

  // Calculate statistics
  const totalSalesVal = orders
    .filter(o => o.paymentStatus === 'Approved')
    .reduce((acc, curr) => acc + curr.totalAmount, 0);

  const pendingPaymentsCount = orders.filter(o => o.paymentStatus === 'Pending').length;
  const runningLotteriesCount = lotteries.filter(l => l.status === 'active').length;

  // Toggle Lottery status
  const handleToggleLotteryStatus = (id: string) => {
    const updated = lotteries.map(l => {
      if (l.id === id) {
        const nextStatus = l.status === 'active' ? 'inactive' : 'active';
        onShowToast(`Lottery "${l.name}" status updated to ${nextStatus}`, 'info');
        return { ...l, status: nextStatus };
      }
      return l;
    });
    onUpdateLotteries(updated);
  };

  // Delete Lottery
  const handleDeleteLottery = (id: string) => {
    if (window.confirm("Are you sure you want to delete this lottery?")) {
      const updated = lotteries.filter(l => l.id !== id);
      onUpdateLotteries(updated);
      onShowToast("Lottery deleted successfully!", "success");
    }
  };

  // Submit Lottery Form
  const handleSaveLottery = (e: React.FormEvent) => {
    e.preventDefault();
    if (!lotteryForm.name) {
      onShowToast("Please provide a lottery name", "error");
      return;
    }

    if (editingLottery) {
      // Edit
      const updated = lotteries.map(l => {
        if (l.id === editingLottery.id) {
          return { ...l, ...lotteryForm } as Lottery;
        }
        return l;
      });
      onUpdateLotteries(updated);
      onShowToast("Lottery updated successfully!", "success");
    } else {
      // Create
      const newLottery: Lottery = {
        id: lotteryForm.name.toLowerCase().replace(/\s+/g, '-'),
        name: lotteryForm.name,
        category: lotteryForm.category || 'daily',
        firstPrize: lotteryForm.firstPrize || '₹10,00,000',
        drawDate: lotteryForm.drawDate || '2026-06-29',
        salesCloseTime: lotteryForm.salesCloseTime || '18:30',
        ticketPrice: Number(lotteryForm.ticketPrice) || 10,
        status: lotteryForm.status || 'active',
        description: lotteryForm.description || '',
        series: lotteryForm.series || ['5', '10', '25', '50', '100'],
        soldCount: 0,
        totalCount: Number(lotteryForm.totalCount) || 5000
      };
      onUpdateLotteries([...lotteries, newLottery]);
      onShowToast("New lottery created successfully!", "success");
    }

    setShowLotteryModal(false);
    setEditingLottery(null);
    setLotteryForm({
      name: '', category: 'daily', firstPrize: '₹10,00,000', drawDate: '2026-06-29', 
      salesCloseTime: '18:30', ticketPrice: 10, status: 'active', description: '',
      series: ['5', '10', '25', '50', '100'], soldCount: 0, totalCount: 5000
    });
  };

  // Approve Payment Action
  const handleApprovePayment = (orderId: string) => {
    const updated = orders.map(o => {
      if (o.id === orderId) {
        onShowToast(`Payment for Order ${o.id} Approved successfully!`, 'success');
        return { ...o, paymentStatus: 'Approved' as const };
      }
      return o;
    });
    onUpdateOrders(updated);
  };

  // Reject Payment Action
  const handleRejectPayment = (orderId: string) => {
    const updated = orders.map(o => {
      if (o.id === orderId) {
        onShowToast(`Payment for Order ${o.id} Rejected.`, 'error');
        return { ...o, paymentStatus: 'Rejected' as const };
      }
      return o;
    });
    onUpdateOrders(updated);
  };

  // User suspend toggle
  const handleToggleUserStatus = (userId: string) => {
    const updated = users.map(u => {
      if (u.id === userId) {
        const nextStatus = u.status === 'active' ? 'suspended' : 'active';
        onShowToast(`User ${u.name} has been ${nextStatus}`, 'info');
        return { ...u, status: nextStatus };
      }
      return u;
    });
    onUpdateUsers(updated);
  };

  // Create winner
  const handleSaveWinner = (e: React.FormEvent) => {
    e.preventDefault();
    if (!winnerForm.winnerName || !winnerForm.ticketNumber) {
      onShowToast("Please fill in all fields", "error");
      return;
    }
    const newWinner: Winner = {
      id: 'w-' + Math.random().toString(36).substring(2, 9),
      winnerName: winnerForm.winnerName,
      lotteryName: winnerForm.lotteryName || 'Rajshree Evening',
      prizeAmount: winnerForm.prizeAmount || '₹10,00,000',
      winningDate: winnerForm.winningDate || '2026-06-28',
      ticketNumber: winnerForm.ticketNumber
    };
    onUpdateWinners([newWinner, ...winners]);
    onShowToast("Winner announced successfully!", "success");
    setShowWinnerModal(false);
  };

  // Create result image
  const handleSaveResult = (e: React.FormEvent) => {
    e.preventDefault();
    const newResult: Result = {
      id: 'r-' + Math.random().toString(36).substring(2, 9),
      lotteryId: 'manual',
      lotteryName: resultForm.lotteryName || 'Rajshree Evening',
      drawDate: resultForm.drawDate || '2026-06-28',
      imageUrl: resultForm.imageUrl || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80'
    };
    onUpdateResults([newResult, ...results]);
    onShowToast("Result Certificate uploaded!", "success");
    setShowResultModal(false);
  };

  // Save System Settings
  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateSettings(settings);
    onShowToast("System settings updated successfully!", "success");
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden min-h-[600px] grid grid-cols-1 lg:grid-cols-12">
      {/* Sidebar Navigation */}
      <div className="lg:col-span-3 bg-slate-900 text-white p-6 space-y-6 flex flex-col justify-between">
        <div className="space-y-6">
          <div className="flex items-center gap-3 pb-4 border-b border-white/10">
            <div className="w-10 h-10 rounded-xl bg-brand-gold flex items-center justify-center text-slate-900 font-extrabold font-display">
              SL
            </div>
            <div>
              <h3 className="font-extrabold font-display text-sm tracking-tight text-white leading-tight">Admin Portal</h3>
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Super Administrator</span>
            </div>
          </div>

          <nav className="flex flex-col gap-1.5" aria-label="Admin Navigation">
            <button
              onClick={() => setActiveTab('stats')}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                activeTab === 'stats' ? 'bg-brand-blue text-white shadow-md' : 'text-slate-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <TrendingUp className="w-4.5 h-4.5" />
              Overview Stats
            </button>
            <button
              onClick={() => setActiveTab('lotteries')}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                activeTab === 'lotteries' ? 'bg-brand-blue text-white shadow-md' : 'text-slate-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <Layers className="w-4.5 h-4.5" />
              Lottery Manager
            </button>
            <button
              onClick={() => setActiveTab('orders')}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                activeTab === 'orders' ? 'bg-brand-blue text-white shadow-md' : 'text-slate-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <Ticket className="w-4.5 h-4.5" />
              Bookings &amp; Cash ({pendingPaymentsCount})
            </button>
            <button
              onClick={() => setActiveTab('results')}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                activeTab === 'results' ? 'bg-brand-blue text-white shadow-md' : 'text-slate-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <Calendar className="w-4.5 h-4.5" />
              Certificates Upload
            </button>
            <button
              onClick={() => setActiveTab('winners')}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                activeTab === 'winners' ? 'bg-brand-blue text-white shadow-md' : 'text-slate-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <Award className="w-4.5 h-4.5" />
              Announce Winners
            </button>
            <button
              onClick={() => setActiveTab('users')}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                activeTab === 'users' ? 'bg-brand-blue text-white shadow-md' : 'text-slate-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <Users className="w-4.5 h-4.5" />
              User Directory
            </button>
            <button
              onClick={() => setActiveTab('settings')}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                activeTab === 'settings' ? 'bg-brand-blue text-white shadow-md' : 'text-slate-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <Settings className="w-4.5 h-4.5" />
              Gateway Settings
            </button>
          </nav>
        </div>

        <div className="bg-white/5 p-4 rounded-2xl border border-white/5 text-xs text-slate-400 space-y-1">
          <div>Logged in as Rima</div>
          <div className="font-bold text-slate-300">Rima23091996@gmail.com</div>
        </div>
      </div>

      {/* Main Content Workspace */}
      <div className="lg:col-span-9 p-6 sm:p-8 space-y-6">
        
        {/* TAB 1: OVERVIEW STATISTICS */}
        {activeTab === 'stats' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-display font-extrabold text-slate-900">Dashboard Metrics</h2>
              <p className="text-sm text-slate-500">Live operational reporting summary.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-slate-50 border border-slate-100 p-5 rounded-2xl">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Approved Sales</span>
                <div className="flex items-baseline gap-2 mt-2">
                  <span className="text-2xl font-black text-slate-950">₹{totalSalesVal}</span>
                  <span className="text-xs text-brand-green font-bold">↑ 14%</span>
                </div>
              </div>
              <div className="bg-slate-50 border border-slate-100 p-5 rounded-2xl">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Awaiting Cash Approval</span>
                <div className="flex items-baseline gap-2 mt-2">
                  <span className="text-2xl font-black text-amber-600">{pendingPaymentsCount}</span>
                  <span className="text-xs text-slate-500">Pending</span>
                </div>
              </div>
              <div className="bg-slate-50 border border-slate-100 p-5 rounded-2xl">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Running Draws</span>
                <div className="flex items-baseline gap-2 mt-2">
                  <span className="text-2xl font-black text-slate-950">{runningLotteriesCount}</span>
                  <span className="text-xs text-brand-green font-bold">Active</span>
                </div>
              </div>
              <div className="bg-slate-50 border border-slate-100 p-5 rounded-2xl">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Total Users</span>
                <div className="flex items-baseline gap-2 mt-2">
                  <span className="text-2xl font-black text-slate-950">{users.length}</span>
                  <span className="text-xs text-slate-500">Registered</span>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5">
              <h4 className="font-bold text-slate-900 text-sm mb-4">Commission Remittance Instructions</h4>
              <p className="text-xs text-slate-600 leading-relaxed max-w-2xl">
                Verify cash transaction slips and approve pending orders to assign digital tickets. Winnings will automatically be calculated and displayed to users instantly upon uploading draw certificate images.
              </p>
            </div>
          </div>
        )}

        {/* TAB 2: LOTTERY MANAGER */}
        {activeTab === 'lotteries' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-display font-extrabold text-slate-900">Manage Lottery Draws</h2>
                <p className="text-sm text-slate-500">Create, edit, toggle, or delete running draw offerings.</p>
              </div>
              <button
                onClick={() => {
                  setEditingLottery(null);
                  setLotteryForm({
                    name: '', category: 'daily', firstPrize: '₹10,00,000', drawDate: '2026-06-29', 
                    salesCloseTime: '18:30', ticketPrice: 10, status: 'active', description: '',
                    series: ['5', '10', '25', '50', '100'], soldCount: 0, totalCount: 5000
                  });
                  setShowLotteryModal(true);
                }}
                className="bg-brand-blue hover:bg-brand-blue-h text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-all flex items-center gap-1.5 shadow-sm"
              >
                <Plus className="w-4 h-4" /> Add Lottery
              </button>
            </div>

            <div className="border border-slate-100 rounded-2xl overflow-hidden bg-white shadow-sm">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-100 text-slate-400 text-xs font-bold uppercase tracking-wider">
                    <th className="p-4 font-semibold">Draw Name</th>
                    <th className="p-4 font-semibold">Price</th>
                    <th className="p-4 font-semibold">1st Prize</th>
                    <th className="p-4 font-semibold">Draw Date &amp; Time</th>
                    <th className="p-4 font-semibold">Status</th>
                    <th className="p-4 font-semibold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {lotteries.map(l => (
                    <tr key={l.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="p-4">
                        <div className="font-bold text-slate-900">{l.name}</div>
                        <div className="text-[10px] text-brand-blue uppercase font-bold tracking-wider mt-0.5">{l.category}</div>
                      </td>
                      <td className="p-4 font-semibold text-slate-900">₹{l.ticketPrice}</td>
                      <td className="p-4 font-black text-brand-gold-dark">{l.firstPrize}</td>
                      <td className="p-4 text-xs">
                        <div className="font-bold text-slate-700">{l.drawDate}</div>
                        <div className="text-slate-400">{l.salesCloseTime} IST</div>
                      </td>
                      <td className="p-4">
                        <button
                          onClick={() => handleToggleLotteryStatus(l.id)}
                          className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold ${
                            l.status === 'active'
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                              : 'bg-slate-100 text-slate-500 border border-slate-200'
                          }`}
                        >
                          {l.status === 'active' ? 'Active' : 'Inactive'}
                        </button>
                      </td>
                      <td className="p-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => {
                              setEditingLottery(l);
                              setLotteryForm(l);
                              setShowLotteryModal(true);
                            }}
                            className="p-1.5 hover:text-brand-blue text-slate-400 hover:bg-slate-50 rounded-lg transition-all"
                            title="Edit"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteLottery(l.id)}
                            className="p-1.5 hover:text-brand-red text-slate-400 hover:bg-slate-50 rounded-lg transition-all"
                            title="Delete"
                          >
                            <Trash className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: BOOKINGS / PENDING ORDERS */}
        {activeTab === 'orders' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-display font-extrabold text-slate-900">Order Verification Center</h2>
              <p className="text-sm text-slate-500">Approve or decline cash bookings submitted from UPI/QR code payment.</p>
            </div>

            <div className="border border-slate-100 rounded-2xl overflow-hidden bg-white shadow-sm">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-100 text-slate-400 text-xs font-bold uppercase tracking-wider">
                    <th className="p-4 font-semibold">User</th>
                    <th className="p-4 font-semibold">Order ID</th>
                    <th className="p-4 font-semibold">Lottery &amp; Tickets</th>
                    <th className="p-4 font-semibold">Total Amount</th>
                    <th className="p-4 font-semibold">Payment Status</th>
                    <th className="p-4 font-semibold text-right">Verification Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {orders.map(o => (
                    <tr key={o.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="p-4">
                        <div className="font-bold text-slate-900">{o.userName}</div>
                        <div className="text-xs text-slate-400">{o.userEmail}</div>
                      </td>
                      <td className="p-4 font-mono font-bold text-brand-blue">{o.id}</td>
                      <td className="p-4 text-xs space-y-1">
                        <div className="font-bold text-slate-800">{o.lotteryName}</div>
                        <div className="flex flex-wrap gap-1">
                          {o.ticketNumbers.map(n => (
                            <span key={n} className="bg-slate-100 border border-slate-200 px-1.5 py-0.5 rounded font-bold font-mono">
                              {o.selectedSeries}-{n}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="p-4 font-bold text-slate-900">₹{o.totalAmount}</td>
                      <td className="p-4">
                        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${
                          o.paymentStatus === 'Approved'
                            ? 'bg-emerald-50 text-emerald-700'
                            : o.paymentStatus === 'Pending'
                            ? 'bg-amber-50 text-amber-600'
                            : 'bg-rose-50 text-brand-red'
                        }`}>
                          {o.paymentStatus}
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        {o.paymentStatus === 'Pending' ? (
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => handleApprovePayment(o.id)}
                              className="bg-brand-green/10 hover:bg-brand-green hover:text-white border border-brand-green/20 text-brand-green text-xs font-bold px-3 py-1.5 rounded-lg transition-all"
                            >
                              Approve Receipt
                            </button>
                            <button
                              onClick={() => handleRejectPayment(o.id)}
                              className="bg-brand-red/10 hover:bg-brand-red hover:text-white border border-brand-red/20 text-brand-red text-xs font-bold px-3 py-1.5 rounded-lg transition-all"
                            >
                              Reject
                            </button>
                          </div>
                        ) : (
                          <span className="text-xs text-slate-400 font-semibold">Processed</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 4: CERTIFICATES UPLOAD */}
        {activeTab === 'results' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-display font-extrabold text-slate-900">Draw Certificate Uploader</h2>
                <p className="text-sm text-slate-500">Upload and replace official results sheet banners.</p>
              </div>
              <button
                onClick={() => setShowResultModal(true)}
                className="bg-brand-blue hover:bg-brand-blue-h text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-all flex items-center gap-1.5 shadow-sm"
              >
                <Plus className="w-4 h-4" /> Upload Certificate Sheet
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {results.map(r => (
                <div key={r.id} className="bg-slate-50 border border-slate-100 rounded-2xl p-5 space-y-4">
                  <div className="aspect-[4/3] rounded-xl overflow-hidden bg-slate-200">
                    <img src={r.imageUrl} alt={r.lotteryName} className="object-cover w-full h-full" referrerPolicy="no-referrer" />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-slate-950 text-sm leading-snug">{r.lotteryName}</h4>
                      <span className="text-xs text-slate-500">Draw Date: {r.drawDate}</span>
                    </div>
                    <span className="bg-emerald-50 text-emerald-700 border border-emerald-100 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">
                      Commission Approved
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: WINNERS MANAGER */}
        {activeTab === 'winners' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-display font-extrabold text-slate-900">Winners Hub Manager</h2>
                <p className="text-sm text-slate-500">Publish and verify recent draw jackpot winners.</p>
              </div>
              <button
                onClick={() => setShowWinnerModal(true)}
                className="bg-brand-blue hover:bg-brand-blue-h text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-all flex items-center gap-1.5 shadow-sm"
              >
                <Plus className="w-4 h-4" /> Publish Winner Card
              </button>
            </div>

            <div className="border border-slate-100 rounded-2xl overflow-hidden bg-white shadow-sm">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-100 text-slate-400 text-xs font-bold uppercase tracking-wider">
                    <th className="p-4 font-semibold">Winner Name</th>
                    <th className="p-4 font-semibold">Prize</th>
                    <th className="p-4 font-semibold">Associated Draw</th>
                    <th className="p-4 font-semibold">Ticket Prefix</th>
                    <th className="p-4 font-semibold text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {winners.map((w, index) => (
                    <tr key={w.id || index} className="hover:bg-slate-50/50 transition-colors">
                      <td className="p-4 font-bold text-slate-900">{w.winnerName}</td>
                      <td className="p-4 font-black text-brand-gold-dark">{w.prizeAmount}</td>
                      <td className="p-4 text-xs font-semibold text-slate-700">{w.lotteryName}</td>
                      <td className="p-4 font-mono font-bold text-brand-blue text-xs">{w.ticketNumber}</td>
                      <td className="p-4 text-right">
                        <button
                          onClick={() => {
                            const updated = winners.filter(win => win.id !== w.id);
                            onUpdateWinners(updated);
                            onShowToast("Winner card deleted successfully!", "info");
                          }}
                          className="text-brand-red/70 hover:text-brand-red hover:bg-slate-50 px-3 py-1.5 rounded-lg text-xs font-bold transition-all border border-transparent hover:border-brand-red/10"
                        >
                          Delete Card
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 6: USER DIRECTORY */}
        {activeTab === 'users' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-display font-extrabold text-slate-900">User Management</h2>
              <p className="text-sm text-slate-500">Monitor active accounts, trace ticket purchase receipts, or suspend accounts.</p>
            </div>

            <div className="border border-slate-100 rounded-2xl overflow-hidden bg-white shadow-sm">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-100 text-slate-400 text-xs font-bold uppercase tracking-wider">
                    <th className="p-4 font-semibold">User details</th>
                    <th className="p-4 font-semibold">Joined Date</th>
                    <th className="p-4 font-semibold">User Status</th>
                    <th className="p-4 font-semibold text-right">Policy Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {users.map(u => (
                    <tr key={u.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="p-4 flex items-center gap-3">
                        <img src={u.avatar} alt={u.name} className="w-9 h-9 rounded-full" referrerPolicy="no-referrer" />
                        <div>
                          <div className="font-bold text-slate-900">{u.name}</div>
                          <div className="text-xs text-slate-400">{u.email}</div>
                        </div>
                      </td>
                      <td className="p-4 text-slate-500 text-xs font-semibold">{u.joinedDate}</td>
                      <td className="p-4">
                        <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold ${
                          u.status === 'active'
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-rose-50 text-brand-red'
                        }`}>
                          {u.status === 'active' ? 'Active' : 'Suspended'}
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        <button
                          onClick={() => handleToggleUserStatus(u.id)}
                          className={`text-xs font-bold px-3 py-1.5 rounded-lg transition-all ${
                            u.status === 'active'
                              ? 'text-brand-red bg-brand-red/10 border border-brand-red/15 hover:bg-brand-red hover:text-white'
                              : 'text-brand-green bg-brand-green/10 border border-brand-green/15 hover:bg-brand-green hover:text-white'
                          }`}
                        >
                          {u.status === 'active' ? 'Suspend Account' : 'Reactivate'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 7: GATEWAY SETTINGS */}
        {activeTab === 'settings' && (
          <form onSubmit={handleSaveSettings} className="space-y-6 max-w-xl">
            <div>
              <h2 className="text-2xl font-display font-extrabold text-slate-900">UPI QR &amp; Gateway Settings</h2>
              <p className="text-sm text-slate-500">Configure public QR code endpoints and UPI support credentials.</p>
            </div>

            <div className="space-y-4">
              <div className="form-group">
                <label className="form-label">Admin UPI ID</label>
                <input
                  type="text"
                  value={settings.upiId}
                  onChange={(e) => onUpdateSettings({ ...settings, upiId: e.target.value })}
                  className="form-input"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Support Number</label>
                <input
                  type="text"
                  value={settings.supportNumber}
                  onChange={(e) => onUpdateSettings({ ...settings, supportNumber: e.target.value })}
                  className="form-input"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Business Address</label>
                <input
                  type="text"
                  value={settings.businessAddress}
                  onChange={(e) => onUpdateSettings({ ...settings, businessAddress: e.target.value })}
                  className="form-input"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Business Operational Hours</label>
                <input
                  type="text"
                  value={settings.businessHours}
                  onChange={(e) => onUpdateSettings({ ...settings, businessHours: e.target.value })}
                  className="form-input"
                  required
                />
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  className="bg-brand-blue hover:bg-brand-blue-h text-white font-bold py-3 px-6 rounded-xl transition-all shadow-sm"
                >
                  Save Gateway Policy Changes
                </button>
              </div>
            </div>
          </form>
        )}
      </div>

      {/* Lottery Creation Modal */}
      {showLotteryModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-xl border border-slate-100">
            <h3 className="text-xl font-display font-extrabold text-slate-900 mb-6">
              {editingLottery ? 'Modify Draw Details' : 'Announce New Lottery Run'}
            </h3>

            <form onSubmit={handleSaveLottery} className="space-y-4">
              <div className="form-group">
                <label className="form-label">Lottery Draw Name</label>
                <input
                  type="text"
                  value={lotteryForm.name || ''}
                  onChange={(e) => setLotteryForm({ ...lotteryForm, name: e.target.value })}
                  className="form-input"
                  placeholder="e.g. Rajshree Weekly Bumper"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="form-group">
                  <label className="form-label">Draw Category</label>
                  <select
                    value={lotteryForm.category || 'daily'}
                    onChange={(e) => setLotteryForm({ ...lotteryForm, category: e.target.value as any })}
                    className="form-input"
                  >
                    <option value="daily">Daily Run</option>
                    <option value="weekly">Weekly Run</option>
                    <option value="monthly">Monthly Run</option>
                    <option value="special">Special Bumper</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Ticket Price (INR)</label>
                  <input
                    type="number"
                    value={lotteryForm.ticketPrice || 10}
                    onChange={(e) => setLotteryForm({ ...lotteryForm, ticketPrice: Number(e.target.value) })}
                    className="form-input"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="form-group">
                  <label className="form-label">First Prize Amount</label>
                  <input
                    type="text"
                    value={lotteryForm.firstPrize || '₹10,00,000'}
                    onChange={(e) => setLotteryForm({ ...lotteryForm, firstPrize: e.target.value })}
                    className="form-input"
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Total Tickets Count</label>
                  <input
                    type="number"
                    value={lotteryForm.totalCount || 5000}
                    onChange={(e) => setLotteryForm({ ...lotteryForm, totalCount: Number(e.target.value) })}
                    className="form-input"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="form-group">
                  <label className="form-label">Draw Date</label>
                  <input
                    type="date"
                    value={lotteryForm.drawDate || '2026-06-29'}
                    onChange={(e) => setLotteryForm({ ...lotteryForm, drawDate: e.target.value })}
                    className="form-input"
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Sales Close Time</label>
                  <input
                    type="text"
                    value={lotteryForm.salesCloseTime || '18:30'}
                    onChange={(e) => setLotteryForm({ ...lotteryForm, salesCloseTime: e.target.value })}
                    className="form-input"
                    placeholder="e.g. 15:00"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Description / Tagline</label>
                <textarea
                  value={lotteryForm.description || ''}
                  onChange={(e) => setLotteryForm({ ...lotteryForm, description: e.target.value })}
                  className="form-input h-20 py-2.5 resize-none"
                  placeholder="Describe draw guidelines..."
                />
              </div>

              <div className="flex items-center gap-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-brand-blue hover:bg-brand-blue-h text-white font-bold py-3 rounded-xl transition-all"
                >
                  Save Changes
                </button>
                <button
                  type="button"
                  onClick={() => setShowLotteryModal(false)}
                  className="flex-1 border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold py-3 rounded-xl transition-all"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Winner Modal */}
      {showWinnerModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-xl border border-slate-100">
            <h3 className="text-xl font-display font-extrabold text-slate-900 mb-6">Announce Draw Winner</h3>

            <form onSubmit={handleSaveWinner} className="space-y-4">
              <div className="form-group">
                <label className="form-label">Winner Name</label>
                <input
                  type="text"
                  value={winnerForm.winnerName || ''}
                  onChange={(e) => setWinnerForm({ ...winnerForm, winnerName: e.target.value })}
                  className="form-input"
                  placeholder="e.g. Sunil Gavaskar"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Lottery Draw</label>
                <select
                  value={winnerForm.lotteryName || ''}
                  onChange={(e) => setWinnerForm({ ...winnerForm, lotteryName: e.target.value })}
                  className="form-input"
                >
                  {lotteries.map(l => (
                    <option key={l.id} value={l.name}>{l.name}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="form-group">
                  <label className="form-label">Prize Amount</label>
                  <input
                    type="text"
                    value={winnerForm.prizeAmount || ''}
                    onChange={(e) => setWinnerForm({ ...winnerForm, prizeAmount: e.target.value })}
                    className="form-input"
                    placeholder="e.g. ₹25,00,000"
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Ticket Masked Number</label>
                  <input
                    type="text"
                    value={winnerForm.ticketNumber || ''}
                    onChange={(e) => setWinnerForm({ ...winnerForm, ticketNumber: e.target.value })}
                    className="form-input"
                    placeholder="e.g. 50-849XX"
                    required
                  />
                </div>
              </div>

              <div className="flex items-center gap-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-brand-blue hover:bg-brand-blue-h text-white font-bold py-3 rounded-xl transition-all"
                >
                  Publish Card
                </button>
                <button
                  type="button"
                  onClick={() => setShowWinnerModal(false)}
                  className="flex-1 border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold py-3 rounded-xl transition-all"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Result Modal */}
      {showResultModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-xl border border-slate-100">
            <h3 className="text-xl font-display font-extrabold text-slate-900 mb-6">Upload Result Certificate Sheet</h3>

            <form onSubmit={handleSaveResult} className="space-y-4">
              <div className="form-group">
                <label className="form-label">Lottery Draw</label>
                <select
                  value={resultForm.lotteryName || ''}
                  onChange={(e) => setResultForm({ ...resultForm, lotteryName: e.target.value })}
                  className="form-input"
                >
                  {lotteries.map(l => (
                    <option key={l.id} value={l.name}>{l.name}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Draw Date</label>
                <input
                  type="date"
                  value={resultForm.drawDate || ''}
                  onChange={(e) => setResultForm({ ...resultForm, drawDate: e.target.value })}
                  className="form-input"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Certificate Banner Image URL</label>
                <input
                  type="text"
                  value={resultForm.imageUrl || ''}
                  onChange={(e) => setResultForm({ ...resultForm, imageUrl: e.target.value })}
                  className="form-input"
                  placeholder="https://example.com/result.jpg"
                  required
                />
              </div>

              <div className="flex items-center gap-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-brand-blue hover:bg-brand-blue-h text-white font-bold py-3 rounded-xl transition-all"
                >
                  Publish Certificate
                </button>
                <button
                  type="button"
                  onClick={() => setShowResultModal(false)}
                  className="flex-1 border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold py-3 rounded-xl transition-all"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
