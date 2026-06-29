import React, { useState } from 'react';
import { 
  TrendingUp, 
  ShoppingBag, 
  Users as UsersIcon, 
  Calendar, 
  Plus, 
  Trash2, 
  Check, 
  X, 
  Upload, 
  Settings, 
  Lock, 
  Unlock, 
  AlertCircle, 
  Search,
  CheckCircle2,
  Trash
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip 
} from 'recharts';
import { Lottery, Order, Winner, User, SystemSettings, Result, LocalDatabase } from '../db';

interface AdminViewProps {
  currentTab: string;
  lotteries: Lottery[];
  setLotteries: React.Dispatch<React.SetStateAction<Lottery[]>>;
  orders: Order[];
  setOrders: React.Dispatch<React.SetStateAction<Order[]>>;
  winners: Winner[];
  setWinners: React.Dispatch<React.SetStateAction<Winner[]>>;
  results: Result[];
  setResults: React.Dispatch<React.SetStateAction<Result[]>>;
  users: User[];
  setUsers: React.Dispatch<React.SetStateAction<User[]>>;
  settings: SystemSettings;
  setSettings: React.Dispatch<React.SetStateAction<SystemSettings>>;
  showToast: (type: 'success' | 'error' | 'info', title: string, message: string) => void;
  lang?: 'en' | 'mr';
  setLang?: (lang: 'en' | 'mr') => void;
}

export const AdminView: React.FC<AdminViewProps> = ({
  currentTab,
  lotteries,
  setLotteries,
  orders,
  setOrders,
  winners,
  setWinners,
  results,
  setResults,
  users,
  setUsers,
  settings,
  setSettings,
  showToast,
  lang = 'en',
  setLang
}) => {
  // Forms & Edit States
  const [newLotteryName, setNewLotteryName] = useState<string>('');
  const [newLotteryPrice, setNewLotteryPrice] = useState<number>(20);
  const [newLotteryPrize, setNewLotteryPrize] = useState<string>('');
  const [newLotteryDate, setNewLotteryDate] = useState<string>('');
  const [newLotteryTime, setNewLotteryTime] = useState<string>('');
  const [newLotteryCategory, setNewLotteryCategory] = useState<'weekly' | 'monthly' | 'daily' | 'special' | 'yearly'>('weekly');
  const [newLotteryDesc, setNewLotteryDesc] = useState<string>('');
  const [editLotteryId, setEditLotteryId] = useState<string | null>(null);

  const [winnerName, setWinnerName] = useState<string>('');
  const [winnerLottery, setWinnerLottery] = useState<string>('');
  const [winnerPrize, setWinnerPrize] = useState<string>('');
  const [winnerDate, setWinnerDate] = useState<string>('');
  const [winnerTicket, setWinnerTicket] = useState<string>('');
  const [winnerImageUrl, setWinnerImageUrl] = useState<string>('');

  const [resultLottery, setResultLottery] = useState<string>('');
  const [resultDate, setResultDate] = useState<string>('');
  const [resultImages, setResultImages] = useState<string[]>(['']);

  const handleAddResultImageField = () => {
    setResultImages([...resultImages, '']);
  };

  const handleRemoveResultImageField = (index: number) => {
    if (resultImages.length > 1) {
      setResultImages(resultImages.filter((_, i) => i !== index));
    } else {
      setResultImages(['']);
    }
  };

  const handleResultImageChange = (index: number, value: string) => {
    const updated = [...resultImages];
    updated[index] = value;
    setResultImages(updated);
  };

  const [userSearchQuery, setUserSearchQuery] = useState<string>('');

  const [lockedTickets, setLockedTickets] = useState<string[]>(['5-9203', '25-9220']);

  const [feedbacks, setFeedbacks] = useState<any[]>(() => LocalDatabase.getFeedbacks());

  const handleDeleteFeedback = (indexToDelete: number) => {
    const updated = feedbacks.filter((_, idx) => idx !== indexToDelete);
    setFeedbacks(updated);
    LocalDatabase.saveFeedbacks(updated);
    // Notify home page of changes immediately
    window.dispatchEvent(new Event('storage'));
    showToast('success', lang === 'mr' ? 'अभिप्राय यशस्वीरित्या हटवला' : 'Feedback Deleted Successfully', lang === 'mr' ? 'निवडलेला ग्राहक अभिप्राय काढला आहे.' : 'The selected customer feedback review has been removed.');
  };

  // Derived Admin stats
  const activeDraws = lotteries.filter((l) => l.status === 'active').length;
  const pendingPayments = orders.filter((o) => o.paymentStatus === 'Pending').length;
  const totalRevenue = orders
    .filter((o) => o.paymentStatus === 'Approved')
    .reduce((sum, o) => sum + o.totalAmount, 0);

  // Line Chart mock data
  const chartData = [
    { name: 'Mon', revenue: 4200 },
    { name: 'Tue', revenue: 7800 },
    { name: 'Wed', revenue: 5400 },
    { name: 'Thu', revenue: 11000 },
    { name: 'Fri', revenue: 15400 },
    { name: 'Sat', revenue: 19500 },
    { name: 'Sun', revenue: 16800 },
  ];

  // Helper date formatting
  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  // --- CRUD Operations ---
  const handleSaveLottery = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLotteryName || !newLotteryPrize || !newLotteryDate || !newLotteryTime) {
      showToast('error', 'Validation Failed', 'Please fill in all the required lottery attributes.');
      return;
    }

    if (editLotteryId) {
      // Edit
      const updated = lotteries.map((l) => {
        if (l.id === editLotteryId) {
          return {
            ...l,
            name: newLotteryName,
            firstPrize: newLotteryPrize,
            drawDate: newLotteryDate,
            salesCloseTime: newLotteryTime,
            ticketPrice: newLotteryPrice,
            category: newLotteryCategory,
            description: newLotteryDesc || 'Licensed government certified draw.'
          } as Lottery;
        }
        return l;
      });
      setLotteries(updated);
      localStorage.setItem("sl_lotteries", JSON.stringify(updated));
      setEditLotteryId(null);
      showToast('success', 'Changes Saved', 'Lottery draw details updated successfully.');
    } else {
      // Create
      const generatedId = newLotteryName.toLowerCase().replace(/[^a-z0-9]/g, '-');
      const fresh: Lottery = {
        id: generatedId,
        name: newLotteryName,
        category: newLotteryCategory,
        firstPrize: newLotteryPrize,
        drawDate: newLotteryDate,
        salesCloseTime: newLotteryTime,
        ticketPrice: newLotteryPrice,
        status: 'active',
        description: newLotteryDesc || 'Licensed government certified draw.',
        series: ["5", "10", "25", "50", "100"],
        soldCount: 0,
        totalCount: 5000
      };
      const updated = [...lotteries, fresh];
      setLotteries(updated);
      localStorage.setItem("sl_lotteries", JSON.stringify(updated));
      showToast('success', 'Draw Created', 'New lottery draw registered to the platform catalog.');
    }

    // Reset
    setNewLotteryName('');
    setNewLotteryPrice(20);
    setNewLotteryPrize('');
    setNewLotteryDate('');
    setNewLotteryTime('');
    setNewLotteryCategory('weekly');
    setNewLotteryDesc('');
  };

  const handleEditLotteryTrigger = (lottery: Lottery) => {
    setNewLotteryName(lottery.name);
    setNewLotteryPrice(lottery.ticketPrice);
    setNewLotteryPrize(lottery.firstPrize);
    setNewLotteryDate(lottery.drawDate);
    setNewLotteryTime(lottery.salesCloseTime);
    setNewLotteryCategory(lottery.category);
    setNewLotteryDesc(lottery.description);
    setEditLotteryId(lottery.id);
  };

  const handleDeleteLottery = (id: string) => {
    const updated = lotteries.filter((l) => l.id !== id);
    setLotteries(updated);
    localStorage.setItem("sl_lotteries", JSON.stringify(updated));
    showToast('success', 'Draw Removed', 'Lottery draw has been successfully deleted.');
  };

  const handleToggleStatus = (id: string) => {
    const updated = lotteries.map((l) => {
      if (l.id === id) {
        return { ...l, status: l.status === 'active' ? 'inactive' : 'active' } as Lottery;
      }
      return l;
    });
    setLotteries(updated);
    localStorage.setItem("sl_lotteries", JSON.stringify(updated));
    showToast('success', 'Draw Status Updated', 'Modified lottery visibility state.');
  };

  const handleAddWinner = (e: React.FormEvent) => {
    e.preventDefault();
    if (!winnerName || !winnerLottery || !winnerPrize || !winnerTicket) {
      showToast('error', 'Incomplete Form', 'All winner fields are required.');
      return;
    }
    const fresh: Winner = {
      id: "w-" + Date.now(),
      winnerName,
      lotteryName: winnerLottery,
      prizeAmount: winnerPrize,
      winningDate: winnerDate || new Date().toISOString().substring(0, 10),
      ticketNumber: winnerTicket,
      winnerImage: winnerImageUrl || undefined
    };
    const updated = [fresh, ...winners];
    setWinners(updated);
    localStorage.setItem("sl_winners", JSON.stringify(updated));
    setWinnerName('');
    setWinnerPrize('');
    setWinnerTicket('');
    setWinnerImageUrl('');
    showToast('success', 'Winner Added', 'Winners Board successfully updated.');
  };

  const handleDeleteWinner = (id: string) => {
    const updated = winners.filter((w) => w.id !== id);
    setWinners(updated);
    localStorage.setItem("sl_winners", JSON.stringify(updated));
    showToast('success', 'Winner Removed', 'Record removed from winners board.');
  };

  const handleAddResult = (e: React.FormEvent) => {
    e.preventDefault();
    const validImages = resultImages.filter(img => img.trim() !== '');
    if (!resultLottery || !resultDate || validImages.length === 0) {
      showToast('error', 'Incomplete Details', 'Please enter draw name, date, and at least one image URL.');
      return;
    }
    const fresh: Result = {
      id: "r-" + Date.now(),
      lotteryId: resultLottery.toLowerCase().replace(/[^a-z0-9]/g, '-'),
      lotteryName: resultLottery,
      drawDate: resultDate,
      imageUrl: validImages[0],
      imageUrls: validImages
    };
    const updated = [fresh, ...results];
    setResults(updated);
    localStorage.setItem("sl_results", JSON.stringify(updated));
    setResultImages(['']);
    showToast('success', 'Result Sheet Uploaded', 'Dynamic results images registered.');
  };

  const handleDeleteResult = (id: string) => {
    const updated = results.filter((r) => r.id !== id);
    setResults(updated);
    localStorage.setItem("sl_results", JSON.stringify(updated));
    showToast('success', 'Result Removed', 'Results sheet removed.');
  };

  const handleUpdateOrderStatus = (id: string, status: 'Approved' | 'Rejected') => {
    const updated = orders.map((o) => {
      if (o.id === id) {
        return { ...o, paymentStatus: status } as Order;
      }
      return o;
    });
    setOrders(updated);
    localStorage.setItem("sl_orders", JSON.stringify(updated));
    showToast('success', 'Order Updated', `Successfully updated payment clearance to ${status}.`);
  };

  const handleToggleUserStatus = (userId: string) => {
    const updated = users.map((u) => {
      if (u.id === userId) {
        return { ...u, status: u.status === 'active' ? 'suspended' : 'active' } as User;
      }
      return u;
    });
    setUsers(updated);
    localStorage.setItem("sl_users", JSON.stringify(updated));
    showToast('success', 'User State Modified', 'Switched customer suspension state.');
  };

  const handleUnlockTicket = (num: string) => {
    setLockedTickets((prev) => prev.filter((t) => t !== num));
    showToast('success', 'Ticket Unlocked', `Successfully released reservation locks on ${num}.`);
  };

  const handleLockTicket = (num: string) => {
    if (lockedTickets.includes(num)) return;
    setLockedTickets((prev) => [...prev, num]);
    showToast('success', 'Ticket Locked', `Created strict administrative lock on ticket ${num}.`);
  };

  const handleUpdateSettings = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem("sl_settings", JSON.stringify(settings));
    showToast('success', 'Configurations Saved', 'UPI ID and support contact numbers updated successfully.');
  };

  return (
    <div className="space-y-6" id="admin-view-content">
      {/* ─── TAB: DASHBOARD ─── */}
      {currentTab === 'dashboard' && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white border border-purple-200 rounded-2xl p-5 flex items-center justify-between shadow-sm text-left">
              <div>
                <span className="text-[10px] text-purple-600 font-bold uppercase tracking-wider block">Gross Sales Revenue</span>
                <h3 className="text-2xl font-black text-purple-900 mt-1">₹{totalRevenue.toLocaleString()}</h3>
                <span className="text-[9px] text-emerald-600 font-bold block mt-1">▲ 14.5% vs last week</span>
              </div>
              <div className="w-12 h-12 bg-purple-50 border border-purple-100 rounded-xl flex items-center justify-center text-purple-600">
                <TrendingUp className="w-5 h-5" />
              </div>
            </div>

            <div className="bg-white border border-purple-200 rounded-2xl p-5 flex items-center justify-between shadow-sm text-left">
              <div>
                <span className="text-[10px] text-purple-600 font-bold uppercase tracking-wider block">Pending Approvals</span>
                <h3 className="text-2xl font-black text-purple-900 mt-1">{pendingPayments} bookings</h3>
                <span className="text-[9px] text-slate-500 font-bold block mt-1">Requires cash check</span>
              </div>
              <div className="w-12 h-12 bg-purple-50 border border-purple-100 rounded-xl flex items-center justify-center text-purple-600">
                <ShoppingBag className="w-5 h-5" />
              </div>
            </div>

            <div className="bg-white border border-purple-200 rounded-2xl p-5 flex items-center justify-between shadow-sm text-left">
              <div>
                <span className="text-[10px] text-purple-600 font-bold uppercase tracking-wider block">Registered Users</span>
                <h3 className="text-2xl font-black text-purple-900 mt-1">{users.length} profiles</h3>
                <span className="text-[9px] text-emerald-650 font-bold block mt-1">● Active database sync</span>
              </div>
              <div className="w-12 h-12 bg-purple-50 border border-purple-100 rounded-xl flex items-center justify-center text-purple-600">
                <UsersIcon className="w-5 h-5" />
              </div>
            </div>

            <div className="bg-white border border-purple-200 rounded-2xl p-5 flex items-center justify-between shadow-sm text-left">
              <div>
                <span className="text-[10px] text-purple-600 font-bold uppercase tracking-wider block">Running Draws</span>
                <h3 className="text-2xl font-black text-purple-900 mt-1">{activeDraws} active</h3>
                <span className="text-[9px] text-slate-500 font-bold block mt-1">Weekly, Monthly, Specials</span>
              </div>
              <div className="w-12 h-12 bg-purple-50 border border-purple-100 rounded-xl flex items-center justify-center text-purple-600">
                <Calendar className="w-5 h-5" />
              </div>
            </div>
          </div>

          {/* Area chart trend visualization */}
          <div className="bg-white border border-purple-200 rounded-3xl p-6 shadow-sm text-left">
            <h4 className="text-sm font-bold text-purple-900 uppercase tracking-wider mb-6">Sales Trend Dashboard (Daily Revenue)</h4>
            <div className="h-64 text-left">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f3e8ff" />
                  <XAxis dataKey="name" stroke="#7e22ce" fontSize={11} />
                  <YAxis stroke="#7e22ce" fontSize={11} />
                  <Tooltip contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e9d5ff', borderRadius: '12px', color: '#1e1b4b' }} />
                  <Area type="monotone" dataKey="revenue" stroke="#8b5cf6" strokeWidth={2.5} fillOpacity={1} fill="url(#colorRev)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {/* ─── TAB: LOTTERIES ─── */}
      {currentTab === 'lotteries' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Form left */}
          <div className="lg:col-span-5 bg-white border border-purple-200 p-6 rounded-2xl space-y-4 shadow-sm text-left">
            <h3 className="text-sm font-black text-purple-900 uppercase tracking-wider pb-3 border-b border-purple-100">
              {editLotteryId ? 'Edit Active Draw' : 'Create New Lottery'}
            </h3>
            <form onSubmit={handleSaveLottery} className="space-y-4">
              <div className="flex flex-col gap-1">
                <label className="text-[10px] text-purple-600 font-bold uppercase tracking-wider">Lottery Name</label>
                <input
                  type="text"
                  placeholder="e.g. Rajshree Weekly Gold"
                  value={newLotteryName}
                  onChange={(e) => setNewLotteryName(e.target.value)}
                  className="w-full text-xs h-10 border border-purple-200 rounded-lg bg-white px-3 text-slate-800 focus:outline-none focus:border-purple-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] text-purple-600 font-bold uppercase tracking-wider">Ticket Price (₹)</label>
                  <input
                    type="number"
                    value={newLotteryPrice}
                    onChange={(e) => setNewLotteryPrice(parseInt(e.target.value) || 0)}
                    className="w-full text-xs h-10 border border-purple-200 rounded-lg bg-white px-3 text-slate-800 focus:outline-none focus:border-purple-500"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] text-purple-600 font-bold uppercase tracking-wider">Category</label>
                  <select
                    value={newLotteryCategory}
                    onChange={(e) => setNewLotteryCategory(e.target.value as any)}
                    className="w-full text-xs h-10 border border-purple-200 rounded-lg bg-white px-2 text-slate-800 focus:outline-none focus:border-purple-500"
                  >
                    <option value="daily">Daily</option>
                    <option value="weekly">Weekly</option>
                    <option value="monthly">Monthly</option>
                    <option value="yearly">Yearly</option>
                    <option value="special">Special</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[10px] text-purple-600 font-bold uppercase tracking-wider">First Prize Value</label>
                <input
                  type="text"
                  placeholder="e.g. ₹5,00,00,000"
                  value={newLotteryPrize}
                  onChange={(e) => setNewLotteryPrize(e.target.value)}
                  className="w-full text-xs h-10 border border-purple-200 rounded-lg bg-white px-3 text-slate-800 focus:outline-none focus:border-purple-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] text-purple-600 font-bold uppercase tracking-wider">Draw Date</label>
                  <input
                    type="date"
                    value={newLotteryDate}
                    onChange={(e) => setNewLotteryDate(e.target.value)}
                    className="w-full text-xs h-10 border border-purple-200 rounded-lg bg-white px-3 text-slate-800 focus:outline-none focus:border-purple-500"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] text-purple-600 font-bold uppercase tracking-wider">Sales Close Time</label>
                  <input
                    type="text"
                    placeholder="e.g. 18:30"
                    value={newLotteryTime}
                    onChange={(e) => setNewLotteryTime(e.target.value)}
                    className="w-full text-xs h-10 border border-purple-200 rounded-lg bg-white px-3 text-slate-800 focus:outline-none focus:border-purple-500"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[10px] text-purple-600 font-bold uppercase tracking-wider">Description</label>
                <textarea
                  rows={2}
                  placeholder="Short marketing description..."
                  value={newLotteryDesc}
                  onChange={(e) => setNewLotteryDesc(e.target.value)}
                  className="w-full text-xs p-3 border border-purple-200 rounded-lg bg-white text-slate-800 focus:outline-none focus:border-purple-500 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 cursor-pointer shadow-md transition-colors"
              >
                <Plus className="w-4 h-4 shrink-0" />
                {editLotteryId ? 'Save Changes' : 'Publish Draw'}
              </button>
            </form>
          </div>

          {/* List right */}
          <div className="lg:col-span-7 bg-white border border-purple-200 rounded-2xl overflow-hidden shadow-sm text-left">
            <div className="p-5 border-b border-purple-100 bg-purple-50/50">
              <h3 className="text-xs font-black text-purple-900 uppercase tracking-wider">Lotteries Listing ({lotteries.length})</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs min-w-[500px]">
                <thead className="bg-purple-50 text-purple-900 font-bold border-b border-purple-100">
                  <tr>
                    <th className="p-4">Lottery Draw</th>
                    <th className="p-4">Prize</th>
                    <th className="p-4">Price</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-purple-100">
                  {lotteries.map((l) => (
                    <tr key={l.id}>
                      <td className="p-4 font-bold text-slate-800">
                        {l.name}
                        <span className="block text-[10px] text-slate-400 mt-0.5 font-normal">Date: {l.drawDate}</span>
                      </td>
                      <td className="p-4 text-purple-700 font-black">{l.firstPrize}</td>
                      <td className="p-4 text-slate-700">₹{l.ticketPrice}</td>
                      <td className="p-4">
                        <button
                          onClick={() => handleToggleStatus(l.id)}
                          className={`px-2.5 py-0.5 rounded-full font-bold text-[9px] uppercase tracking-wider cursor-pointer border ${
                            l.status === 'active'
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                              : 'bg-rose-50 text-rose-700 border-rose-200'
                          }`}
                        >
                          {l.status}
                        </button>
                      </td>
                      <td className="p-4 space-x-2">
                        <button
                          onClick={() => handleEditLotteryTrigger(l)}
                          className="text-purple-600 hover:text-purple-800 font-bold"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDeleteLottery(l.id)}
                          className="text-red-500 hover:text-red-700 font-bold"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ─── TAB: BOOKINGS ─── */}
      {currentTab === 'bookings' && (
        <div className="bg-white border border-purple-200 rounded-2xl overflow-hidden shadow-sm text-left">
          <div className="p-5 border-b border-purple-100 bg-purple-50/50">
            <h3 className="text-xs font-black text-purple-900 uppercase tracking-wider">Customer Orders and Reservations ({orders.length})</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs min-w-[700px]">
              <thead className="bg-purple-50 text-purple-900 font-bold border-b border-purple-100">
                <tr>
                  <th className="p-4">Customer Details</th>
                  <th className="p-4">Lottery Draw Info</th>
                  <th className="p-4">Series &amp; Numbers</th>
                  <th className="p-4">Price</th>
                  <th className="p-4">Clearence Status</th>
                  <th className="p-4">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-purple-100">
                {orders.map((o) => (
                  <tr key={o.id}>
                    <td className="p-4 text-slate-800">
                      <div className="font-bold">{o.userName}</div>
                      <span className="block text-[10px] text-slate-400 mt-0.5">{o.userEmail}</span>
                    </td>
                    <td className="p-4">
                      <div className="font-bold text-purple-950">{o.lotteryName}</div>
                      <span className="block text-[10px] text-slate-400 mt-0.5">Booking ID: {o.id}</span>
                    </td>
                    <td className="p-4 space-y-1">
                      <div className="font-bold text-purple-700">Series {o.selectedSeries}</div>
                      <div className="flex flex-wrap gap-1">
                        {o.ticketNumbers.map((num) => (
                          <span key={num} className="bg-purple-50 border border-purple-100 rounded px-1.5 py-0.5 text-[10px] font-mono text-purple-700 font-semibold">
                            {num}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="p-4 font-bold text-slate-800">₹{o.totalAmount}</td>
                    <td className="p-4">
                      <span className={`px-2 py-0.5 rounded-full font-bold text-[9px] uppercase tracking-wider border ${
                        o.paymentStatus === 'Approved'
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : o.paymentStatus === 'Pending'
                          ? 'bg-amber-50 text-amber-700 border-amber-200'
                          : 'bg-rose-50 text-rose-700 border-rose-200'
                      }`}>
                        {o.paymentStatus}
                      </span>
                    </td>
                    <td className="p-4 space-x-2">
                      {o.paymentStatus === 'Pending' && (
                        <>
                          <button
                            onClick={() => handleUpdateOrderStatus(o.id, 'Approved')}
                            className="text-emerald-600 hover:text-emerald-800 font-bold"
                          >
                            Approve
                          </button>
                          <button
                            onClick={() => handleUpdateOrderStatus(o.id, 'Rejected')}
                            className="text-rose-600 hover:text-rose-800 font-bold"
                          >
                            Reject
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ─── TAB: RESULTS ─── */}
      {currentTab === 'results' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start text-left">
          {/* Upload results */}
          <div className="lg:col-span-5 bg-white border border-purple-200 p-6 rounded-2xl space-y-4 shadow-sm">
            <h3 className="text-sm font-black text-purple-900 uppercase tracking-wider pb-3 border-b border-purple-100">
              Upload Draw Results Sheets
            </h3>
            <form onSubmit={handleAddResult} className="space-y-4">
              <div className="flex flex-col gap-1">
                <label className="text-[10px] text-purple-600 font-bold uppercase tracking-wider">Lottery Draw Name</label>
                <input
                  type="text"
                  placeholder="e.g. Rajshree Evening"
                  value={resultLottery}
                  onChange={(e) => setResultLottery(e.target.value)}
                  className="w-full text-xs h-10 border border-purple-200 rounded-lg bg-white px-3 text-slate-800 focus:outline-none focus:border-purple-500"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[10px] text-purple-600 font-bold uppercase tracking-wider">Draw Date</label>
                <input
                  type="date"
                  value={resultDate}
                  onChange={(e) => setResultDate(e.target.value)}
                  className="w-full text-xs h-10 border border-purple-200 rounded-lg bg-white px-3 text-slate-800 focus:outline-none focus:border-purple-500"
                />
              </div>

              <div className="space-y-3">
                <label className="text-[10px] text-purple-600 font-bold uppercase tracking-wider block">Results Sheets Images URLs</label>
                
                {resultImages.map((imgUrl, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <input
                      type="text"
                      placeholder={`Paste Image URL ${index + 1}...`}
                      value={imgUrl}
                      onChange={(e) => handleResultImageChange(index, e.target.value)}
                      className="flex-1 text-xs h-10 border border-purple-200 rounded-lg bg-white px-3 text-slate-800 focus:outline-none focus:border-purple-500"
                    />
                    {resultImages.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveResultImageField(index)}
                        className="h-10 w-10 bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 rounded-lg flex items-center justify-center cursor-pointer transition-colors shrink-0"
                      >
                        <Trash className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))}

                <button
                  type="button"
                  onClick={handleAddResultImageField}
                  className="w-full py-2 bg-purple-50 hover:bg-purple-100 text-purple-700 border border-dashed border-purple-300 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <Plus className="w-4 h-4" /> Add Another Result Image
                </button>
                <span className="text-[9px] text-slate-500 block mt-1">Provide multiple result images which will render sequentially for this date.</span>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 cursor-pointer shadow-md transition-colors"
              >
                <Upload className="w-4 h-4" /> Upload Results Sheets
              </button>
            </form>
          </div>

          {/* Listing */}
          <div className="lg:col-span-7 bg-white border border-purple-200 rounded-2xl overflow-hidden shadow-sm">
            <div className="p-5 border-b border-purple-100 bg-purple-50/50">
              <h3 className="text-xs font-black text-purple-900 uppercase tracking-wider">Results Board Sheets ({results.length})</h3>
            </div>
            <div className="p-4 space-y-4">
              {results.length === 0 ? (
                <div className="text-center py-10 text-slate-400 text-xs">No result sheets found.</div>
              ) : (
                results.map((r) => {
                  const imageCount = r.imageUrls ? r.imageUrls.length : 1;
                  const urls = r.imageUrls && r.imageUrls.length > 0 ? r.imageUrls : [r.imageUrl || ""];
                  return (
                    <div key={r.id} className="flex flex-col sm:flex-row sm:items-center gap-4 justify-between border-b border-purple-50 pb-3 last:border-0 last:pb-0">
                      <div className="flex items-center gap-4">
                        <div className="relative w-12 h-12 shrink-0">
                          <img
                            src={urls[0] || "https://images.unsplash.com/photo-1580137189272-c9379f8864fd?auto=format&fit=crop&w=120&q=80"}
                            alt=""
                            className="w-12 h-12 rounded border border-purple-200 bg-purple-50 object-cover shadow-sm"
                            referrerPolicy="no-referrer"
                          />
                          {urls.length > 1 && (
                            <span className="absolute -top-1.5 -right-1.5 bg-purple-600 text-white text-[8px] font-black w-5 h-5 rounded-full flex items-center justify-center shadow-md border border-white">
                              +{urls.length - 1}
                            </span>
                          )}
                        </div>
                        <div>
                          <div className="font-bold text-xs text-purple-950">{r.lotteryName}</div>
                          <div className="text-[10px] text-slate-500 mt-0.5 flex items-center gap-2">
                            <span>{formatDate(r.drawDate)}</span>
                            <span className="bg-purple-100 text-purple-800 text-[9px] px-1.5 py-0.5 rounded font-bold">{imageCount} {imageCount === 1 ? 'image' : 'images'}</span>
                          </div>
                        </div>
                      </div>
                      <button
                        onClick={() => handleDeleteResult(r.id)}
                        className="p-2 text-red-500 hover:bg-red-50 border border-transparent hover:border-red-100 rounded-xl transition-colors cursor-pointer"
                      >
                        <Trash className="w-4 h-4" />
                      </button>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}

      {/* ─── TAB: WINNERS ─── */}
      {currentTab === 'winners' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Form */}
          <div className="lg:col-span-5 bg-white border border-purple-200 p-6 rounded-2xl space-y-4 shadow-sm text-left">
            <h3 className="text-sm font-black text-purple-900 uppercase tracking-wider pb-3 border-b border-purple-100">
              Add Winner Entry to Hall of Fame
            </h3>
            <form onSubmit={handleAddWinner} className="space-y-4">
              <div className="flex flex-col gap-1">
                <label className="text-[10px] text-purple-600 font-bold uppercase tracking-wider">Winner Name</label>
                <input
                  type="text"
                  placeholder="e.g. Priya Sharma"
                  value={winnerName}
                  onChange={(e) => setWinnerName(e.target.value)}
                  className="w-full text-xs h-10 border border-purple-200 rounded-lg bg-white px-3 text-slate-800 focus:outline-none focus:border-purple-500"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[10px] text-purple-600 font-bold uppercase tracking-wider">Lottery Draw Name</label>
                <input
                  type="text"
                  placeholder="e.g. Rajshree Weekly Gold"
                  value={winnerLottery}
                  onChange={(e) => setWinnerLottery(e.target.value)}
                  className="w-full text-xs h-10 border border-purple-200 rounded-lg bg-white px-3 text-slate-800 focus:outline-none focus:border-purple-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] text-purple-600 font-bold uppercase tracking-wider">Winning Date</label>
                  <input
                    type="date"
                    value={winnerDate}
                    onChange={(e) => setWinnerDate(e.target.value)}
                    className="w-full text-xs h-10 border border-purple-200 rounded-lg bg-white px-3 text-slate-800 focus:outline-none focus:border-purple-500"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] text-purple-600 font-bold uppercase tracking-wider">Ticket Number</label>
                  <input
                    type="text"
                    placeholder="e.g. 5-104XX"
                    value={winnerTicket}
                    onChange={(e) => setWinnerTicket(e.target.value)}
                    className="w-full text-xs h-10 border border-purple-200 rounded-lg bg-white px-3 text-slate-800 focus:outline-none focus:border-purple-500"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[10px] text-purple-600 font-bold uppercase tracking-wider">Prize Amount</label>
                <input
                  type="text"
                  placeholder="e.g. ₹25,00,000"
                  value={winnerPrize}
                  onChange={(e) => setWinnerPrize(e.target.value)}
                  className="w-full text-xs h-10 border border-purple-200 rounded-lg bg-white px-3 text-slate-800 focus:outline-none focus:border-purple-500"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[10px] text-purple-600 font-bold uppercase tracking-wider">Winner Image URL (Optional)</label>
                <input
                  type="text"
                  placeholder="e.g. https://images.unsplash.com/photo-..."
                  value={winnerImageUrl}
                  onChange={(e) => setWinnerImageUrl(e.target.value)}
                  className="w-full text-xs h-10 border border-purple-200 rounded-lg bg-white px-3 text-slate-800 focus:outline-none focus:border-purple-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 cursor-pointer shadow-md transition-colors"
              >
                <Plus className="w-4 h-4" /> Add Winner
              </button>
            </form>
          </div>

          {/* List */}
          <div className="lg:col-span-7 bg-white border border-purple-200 rounded-2xl overflow-hidden shadow-sm text-left">
            <div className="p-5 border-b border-purple-100 bg-purple-50/50">
              <h3 className="text-xs font-black text-purple-900 uppercase tracking-wider">Winners Listing ({winners.length})</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs min-w-[500px]">
                <thead className="bg-purple-50 text-purple-900 font-bold border-b border-purple-100">
                  <tr>
                    <th className="p-4">Winner</th>
                    <th className="p-4">Lottery Draw</th>
                    <th className="p-4">Prize amount</th>
                    <th className="p-4">Ticket</th>
                    <th className="p-4"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-purple-100">
                  {winners.map((w) => (
                    <tr key={w.id}>
                      <td className="p-4 font-bold text-slate-800">{w.winnerName}</td>
                      <td className="p-4 text-slate-700">{w.lotteryName}</td>
                      <td className="p-4 text-purple-750 font-black">{w.prizeAmount}</td>
                      <td className="p-4 font-mono font-bold text-slate-500">{w.ticketNumber}</td>
                      <td className="p-4 text-center">
                        <button
                          onClick={() => handleDeleteWinner(w.id)}
                          className="text-red-500 hover:text-red-700 font-semibold cursor-pointer"
                        >
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ─── TAB: USERS ─── */}
      {currentTab === 'users' && (
        <div className="bg-white border border-purple-200 rounded-2xl overflow-hidden shadow-sm text-left">
          <div className="p-5 border-b border-purple-100 bg-purple-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h3 className="text-xs font-black text-purple-900 uppercase tracking-wider">Registered Users Directory ({users.length})</h3>
            
            <div className="relative w-full sm:max-w-xs shrink-0">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-purple-400" />
              <input
                type="text"
                placeholder="Lookup user email or name..."
                value={userSearchQuery}
                onChange={(e) => setUserSearchQuery(e.target.value)}
                className="w-full text-xs h-9 pl-9 pr-4 border border-purple-200 rounded-lg bg-white text-slate-800 focus:outline-none focus:border-purple-500"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs min-w-[600px]">
              <thead className="bg-purple-50 text-purple-900 font-bold border-b border-purple-100">
                <tr>
                  <th className="p-4">Customer</th>
                  <th className="p-4">Joined Date</th>
                  <th className="p-4">Payments</th>
                  <th className="p-4">Clearence Status</th>
                  <th className="p-4">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-purple-100">
                {users.filter((u) => u.name.toLowerCase().includes(userSearchQuery.toLowerCase()) || u.email.toLowerCase().includes(userSearchQuery.toLowerCase())).map((u) => {
                  const userOrders = orders.filter((o) => o.userId === u.id);
                  const isSuspended = u.status === 'suspended';

                  return (
                    <tr key={u.id}>
                      <td className="p-4 flex items-center gap-3">
                        <img src={u.avatar} alt="" className="w-10 h-10 rounded-full object-cover shrink-0" referrerPolicy="no-referrer" />
                        <div>
                          <div className="font-bold text-slate-800 leading-tight">{u.name}</div>
                          <span className="text-[10px] text-slate-400 mt-0.5 block">{u.email}</span>
                        </div>
                      </td>
                      <td className="p-4 font-semibold text-slate-500">{u.joinedDate}</td>
                      <td className="p-4 font-bold text-purple-700">{userOrders.length} bookings</td>
                      <td className="p-4">
                        <span className={`px-2 py-0.5 rounded-full font-bold text-[9px] uppercase tracking-wider border ${
                          !isSuspended
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                            : 'bg-rose-50 text-rose-700 border-rose-200'
                        }`}>
                          {u.status}
                        </span>
                      </td>
                      <td className="p-4">
                        <button
                          onClick={() => handleToggleUserStatus(u.id)}
                          className={`text-xs font-bold ${isSuspended ? 'text-emerald-600 hover:text-emerald-800' : 'text-red-500 hover:text-red-700'} cursor-pointer`}
                        >
                          {isSuspended ? 'Unsuspend' : 'Suspend User'}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ─── TAB: SETTINGS ─── */}
      {currentTab === 'settings' && (
        <div className="bg-white border border-purple-200 rounded-2xl p-6 space-y-6 max-w-2xl text-left shadow-sm">
          <div className="border-b border-purple-100 pb-3">
            <h3 className="text-sm font-black text-purple-900 uppercase tracking-wider">Gateway UPI &amp; Platform Configuration</h3>
          </div>
          <form onSubmit={handleUpdateSettings} className="space-y-4 text-xs">
            <div className="flex flex-col gap-1.5">
              <label className="font-bold text-purple-700 uppercase tracking-wider text-[10px]">Merchant UPI ID</label>
              <input
                type="text"
                value={settings.upiId}
                onChange={(e) => setSettings({ ...settings, upiId: e.target.value })}
                className="w-full text-xs h-10 border border-purple-200 rounded-lg bg-white px-3 text-slate-850 focus:outline-none focus:border-purple-500"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="font-bold text-purple-700 uppercase tracking-wider text-[10px]">Support Number / WhatsApp Business</label>
              <input
                type="text"
                value={settings.supportNumber}
                onChange={(e) => setSettings({ ...settings, supportNumber: e.target.value })}
                className="w-full text-xs h-10 border border-purple-200 rounded-lg bg-white px-3 text-slate-850 focus:outline-none focus:border-purple-500"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="font-bold text-purple-700 uppercase tracking-wider text-[10px]">Business Physical Store Address</label>
              <input
                type="text"
                value={settings.businessAddress}
                onChange={(e) => setSettings({ ...settings, businessAddress: e.target.value })}
                className="w-full text-xs h-10 border border-purple-200 rounded-lg bg-white px-3 text-slate-850 focus:outline-none focus:border-purple-500"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="font-bold text-purple-700 uppercase tracking-wider text-[10px]">Merchant QR Code URL</label>
              <input
                type="text"
                value={settings.adminQrCode}
                onChange={(e) => setSettings({ ...settings, adminQrCode: e.target.value })}
                className="w-full text-xs h-10 border border-purple-200 rounded-lg bg-white px-3 text-slate-850 focus:outline-none focus:border-purple-500"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-purple-100">
              <div className="flex flex-col gap-1.5">
                <label className="font-bold text-purple-700 uppercase tracking-wider text-[10px]">Prizes Disbursed Stat</label>
                <input
                  type="text"
                  value={settings.statPrizesDisbursed || ''}
                  onChange={(e) => setSettings({ ...settings, statPrizesDisbursed: e.target.value })}
                  placeholder="e.g. ₹847 Cr+"
                  className="w-full text-xs h-10 border border-purple-200 rounded-lg bg-white px-3 text-slate-850 focus:outline-none focus:border-purple-500"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-bold text-purple-700 uppercase tracking-wider text-[10px]">Verified Winners Stat</label>
                <input
                  type="text"
                  value={settings.statVerifiedWinners || ''}
                  onChange={(e) => setSettings({ ...settings, statVerifiedWinners: e.target.value })}
                  placeholder="e.g. 3.2L+"
                  className="w-full text-xs h-10 border border-purple-200 rounded-lg bg-white px-3 text-slate-850 focus:outline-none focus:border-purple-500"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-bold text-purple-700 uppercase tracking-wider text-[10px]">Secure Payouts Stat</label>
                <input
                  type="text"
                  value={settings.statSecurePayouts || ''}
                  onChange={(e) => setSettings({ ...settings, statSecurePayouts: e.target.value })}
                  placeholder="e.g. 100%"
                  className="w-full text-xs h-10 border border-purple-200 rounded-lg bg-white px-3 text-slate-850 focus:outline-none focus:border-purple-500"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-bold text-purple-700 uppercase tracking-wider text-[10px]">Licensed Trust Stat</label>
                <input
                  type="text"
                  value={settings.statLicensedTrust || ''}
                  onChange={(e) => setSettings({ ...settings, statLicensedTrust: e.target.value })}
                  placeholder="e.g. 14+ Yrs"
                  className="w-full text-xs h-10 border border-purple-200 rounded-lg bg-white px-3 text-slate-855 focus:outline-none focus:border-purple-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-purple-100">
              <div className="flex flex-col gap-1.5">
                <label className="font-bold text-purple-700 uppercase tracking-wider text-[10px]">Active Promo Code</label>
                <input
                  type="text"
                  value={settings.promoCode || ''}
                  onChange={(e) => setSettings({ ...settings, promoCode: e.target.value.toUpperCase() })}
                  placeholder="e.g. DIWALI25"
                  className="w-full text-xs h-10 border border-purple-200 rounded-lg bg-white px-3 text-slate-850 focus:outline-none focus:border-purple-500"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-bold text-purple-700 uppercase tracking-wider text-[10px]">Discount Value (₹)</label>
                <input
                  type="number"
                  value={settings.promoDiscount ?? ''}
                  onChange={(e) => setSettings({ ...settings, promoDiscount: parseInt(e.target.value) || 0 })}
                  placeholder="e.g. 50"
                  className="w-full text-xs h-10 border border-purple-200 rounded-lg bg-white px-3 text-slate-850 focus:outline-none focus:border-purple-500"
                />
              </div>
            </div>

            {/* Draw Frequency configuration */}
            <div className="flex flex-col gap-1.5 pt-4 border-t border-purple-100">
              <label className="font-bold text-purple-700 uppercase tracking-wider text-[10px]">Configured Draw Intervals (v1)</label>
              <p className="text-[10px] text-slate-500 mb-1">Select which draw types are enabled. Unchecked intervals will be hidden/excluded from the user site.</p>
              <div className="flex flex-wrap gap-4 bg-purple-50/50 p-3.5 rounded-lg border border-purple-100">
                {['daily', 'weekly', 'monthly', 'yearly', 'special'].map((cat) => {
                  const isExcluded = (settings.excludedCategories || []).includes(cat);
                  return (
                    <label key={cat} className="flex items-center gap-2 cursor-pointer text-purple-950 hover:text-purple-800 select-none">
                      <input
                        type="checkbox"
                        checked={!isExcluded}
                        onChange={(e) => {
                          const currentExcluded = settings.excludedCategories || [];
                          let nextExcluded;
                          if (e.target.checked) {
                            nextExcluded = currentExcluded.filter((c) => c !== cat);
                          } else {
                            nextExcluded = [...currentExcluded, cat];
                          }
                          setSettings({ ...settings, excludedCategories: nextExcluded });
                        }}
                        className="rounded bg-white border-purple-200 text-purple-600 focus:ring-purple-500 w-4 h-4 cursor-pointer"
                      />
                      <span className="capitalize font-bold text-xs">{cat}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            <button
              type="submit"
              className="px-6 py-2.5 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl text-xs shadow-md cursor-pointer flex items-center gap-1.5 self-start transition-colors"
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" /> Save Configurations
            </button>
          </form>
        </div>
      )}

      {/* ─── TAB: FEEDBACK ─── */}
      {currentTab === 'feedback' && (
        <div className="bg-white border border-purple-200 rounded-2xl p-6 shadow-sm space-y-6 text-left">
          <div>
            <h2 className="text-base font-black text-purple-900">
              {lang === 'mr' ? 'ग्राहक अभिप्राय व्यवस्थापन' : 'Customer Feedback Management'}
            </h2>
            <p className="text-xs text-purple-600">
              {lang === 'mr' ? 'ग्राहक अभिप्राय पहा आणि नकारात्मक किंवा अवांछित पुनरावलोकने काढून टाका.' : 'View customer feedback and delete negative or unsolicited reviews.'}
            </p>
          </div>

          <div className="space-y-4">
            {feedbacks.length === 0 ? (
              <div className="text-center py-12 border border-dashed border-purple-200 rounded-2xl bg-purple-50/20">
                <p className="text-sm font-bold text-purple-600">
                  {lang === 'mr' ? 'अद्याप कोणताही अभिप्राय सबमिट केलेला नाही.' : 'No feedback submitted yet.'}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {feedbacks.map((f: any, idx: number) => (
                  <div key={idx} className="bg-purple-50/30 border border-purple-100 p-4 rounded-2xl relative flex flex-col justify-between">
                    <button
                      onClick={() => handleDeleteFeedback(idx)}
                      className="absolute top-3 right-3 p-1 text-purple-450 hover:text-red-600 hover:bg-red-50 rounded-full transition-all cursor-pointer"
                      title="Delete Feedback"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                    
                    <div className="space-y-2 pr-6">
                      <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <span 
                            key={star} 
                            className={`text-sm ${star <= f.rating ? 'text-amber-400' : 'text-slate-200'}`}
                          >
                            ★
                          </span>
                        ))}
                        <span className="text-[10px] text-purple-500 font-bold ml-1">
                          ({f.rating}/5)
                        </span>
                      </div>
                      
                      <p className="text-xs font-bold text-purple-950 italic leading-relaxed">
                        "{f.message}"
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-purple-100 flex items-center justify-between text-[10px] text-purple-500 font-semibold">
                      <span>— {f.name}</span>
                      <span>{new Date(f.date).toLocaleDateString()}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
