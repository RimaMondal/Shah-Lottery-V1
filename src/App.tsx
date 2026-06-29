/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Ticket, 
  Calendar, 
  Clock, 
  Flame, 
  Award, 
  CheckCircle2, 
  AlertCircle, 
  Copy, 
  Upload, 
  ZoomIn, 
  Download, 
  ChevronLeft, 
  ChevronRight, 
  Search, 
  Trash2, 
  Plus, 
  X,
  Filter,
  Users as UsersIcon,
  ShieldAlert,
  ArrowRight,
  TrendingUp,
  CreditCard,
  Percent,
  Check,
  AlertTriangle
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

import { LocalDatabase, Lottery, Order, Winner, Result, User, SystemSettings } from './db';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Carousel } from './components/Carousel';
import { AdminLayout } from './components/AdminLayout';
import { ToastContainer, ToastMessage } from './components/Toast';

// Client Views Imports
import { HomeView } from './components/HomeView';
import { LotteriesView } from './components/LotteriesView';
import { BookingView } from './components/BookingView';
import { CartView } from './components/CartView';
import { PaymentView } from './components/PaymentView';
import { SuccessView } from './components/SuccessView';
import { ResultsView } from './components/ResultsView';
import { WinnersView } from './components/WinnersView';
import { MyTicketsView } from './components/MyTicketsView';
import { LoginView } from './components/LoginView';
import { AdminView } from './components/AdminView';
import { FaqView } from './components/FaqView';

export default function App() {
  // --- Core States ---
  const [currentView, setCurrentView] = useState<string>('home');
  const [adminTab, setAdminTab] = useState<string>('dashboard');
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [lang, setLang] = useState<'en' | 'mr'>(() => (localStorage.getItem('sl_lang') as 'en' | 'mr') || 'en');
  
  // Database States
  const [lotteries, setLotteries] = useState<Lottery[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [winners, setWinners] = useState<Winner[]>([]);
  const [results, setResults] = useState<Result[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [settings, setSettings] = useState<SystemSettings>({
    adminQrCode: '',
    upiId: '',
    supportNumber: '',
    businessAddress: '',
    businessHours: '',
    logoUrl: ''
  });

  // Logged-in User State (Rajesh Kumar as default authenticated session)
  const [currentUser, setCurrentUser] = useState<User | null>({
    id: "u1",
    name: "Rajesh Kumar",
    email: "rajesh.kumar@gmail.com",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80",
    joinedDate: "2025-10-12",
    status: "active",
    role: "CUSTOMER"
  });

  // --- Booking States ---
  const [bookingLottery, setBookingLottery] = useState<Lottery | null>(null);
  const [bookingSeries, setBookingSeries] = useState<string>('5');
  const [bookingDrawDate, setBookingDrawDate] = useState<string>('');
  const [bookingTickets, setBookingTickets] = useState<{ number: string; available: boolean }[]>([]);
  const [selectedTicketNumbers, setSelectedTicketNumbers] = useState<string[]>([]);
  const [searchTicketQuery, setSearchTicketQuery] = useState<string>('');

  // --- Cart / Payment States ---
  const [promoCode, setPromoCode] = useState<string>('');
  const [promoDiscount, setPromoDiscount] = useState<number>(0);
  const [paymentMethod, setPaymentMethod] = useState<'Online' | 'Cash'>('Online');
  const [uploadedScreenshot, setUploadedScreenshot] = useState<string | null>(null);
  const [lastPlacedOrder, setLastPlacedOrder] = useState<Order | null>(null);

  // --- Results Gallery States ---
  const [resultsDateFilter, setResultsDateFilter] = useState<string>('2026-06-27');
  const [zoomResultImage, setZoomResultImage] = useState<boolean>(false);
  const [resultsIndex, setResultsIndex] = useState<number>(0);

  // --- Winners Board Filters ---
  const [winnersSearch, setWinnersSearch] = useState<string>('');

  // --- Admin Form Creation States ---
  const [newLottery, setNewLottery] = useState<Partial<Lottery>>({
    name: '', category: 'weekly', firstPrize: '', drawDate: '', salesCloseTime: '', ticketPrice: 20, description: ''
  });
  const [editingLotteryId, setEditingLotteryId] = useState<string | null>(null);
  const [newWinner, setNewWinner] = useState<Partial<Winner>>({
    winnerName: '', lotteryName: '', prizeAmount: '', winningDate: '', ticketNumber: ''
  });

  // --- Loading / Animations States ---
  const [isProcessingPayment, setIsProcessingPayment] = useState<boolean>(false);

  // --- Initialize Database on Load ---
  useEffect(() => {
    setLotteries(LocalDatabase.getLotteries());
    setOrders(LocalDatabase.getOrders());
    setWinners(LocalDatabase.getWinners());
    setResults(LocalDatabase.getResults());
    setUsers(LocalDatabase.getUsers());
    setSettings(LocalDatabase.getSettings());
  }, []);

  // --- Toast Trigger Helper ---
  const addToast = (type: 'success' | 'error' | 'info', title: string, message: string) => {
    const id = Date.now().toString();
    setToasts((prev) => [...prev, { id, type, title, message }]);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => toastId(t) !== id));
  };

  const toastId = (t: ToastMessage) => t.id;

  // --- Navigation & Flow Controls ---
  const handleNavigate = (view: string) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // --- Autocomplete Login Simulation ---
  const handleGoogleLogin = () => {
    const defaultUser: User = {
      id: "u1",
      name: "Rajesh Kumar",
      email: "rajesh.kumar@gmail.com",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80",
      joinedDate: "2025-10-12",
      status: "active",
      role: "CUSTOMER"
    };
    setCurrentUser(defaultUser);
    addToast('success', 'Authenticated Successfully', 'Logged in as Rajesh Kumar via Google authentication.');
    handleNavigate('home');
  };

  const handleSignOut = () => {
    setCurrentUser(null);
    addToast('info', 'Signed Out', 'You have been logged out of your Google account.');
    goHome();
  };

  const go = (view: string) => {
    goView(view);
  };

  const goHome = () => go('home');

  const goLotteries = () => go('lotteries');

  const goResults = () => go('results');

  const goTickets = () => go('tickets');

  const goLogin = () => go('login');

  const goAdmin = () => go('admin');

  const goView = (view: string) => {
    if (view === 'tickets' && !currentUser) {
      addToast('info', 'Authentication Required', 'Please connect with Google to view active ticket stubs.');
      setCurrentView('login');
      return;
    }
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // --- Booking Screen Actions ---
  const handleSelectLotteryForBooking = (lottery: Lottery) => {
    setBookingLottery(lottery);
    setBookingSeries('5');
    setBookingDrawDate(lottery.drawDate);
    setSelectedTicketNumbers([]);
    setSearchTicketQuery('');
    
    // Generate high-fidelity available/sold tickets
    const tickets = LocalDatabase.generateTicketsForSeries('5', lottery.drawDate);
    setBookingTickets(tickets);
    setCurrentView('booking');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSeriesChange = (series: string) => {
    setBookingSeries(series);
    setSelectedTicketNumbers([]);
    if (bookingLottery) {
      const tickets = LocalDatabase.generateTicketsForSeries(series, bookingDrawDate);
      setBookingTickets(tickets);
    }
  };

  const handleDrawDateChange = (date: string) => {
    setBookingDrawDate(date);
    setSelectedTicketNumbers([]);
    if (bookingLottery) {
      const tickets = LocalDatabase.generateTicketsForSeries(bookingSeries, date);
      setBookingTickets(tickets);
    }
  };

  const handleToggleTicketNumber = (num: string, available: boolean) => {
    if (!available) return;
    if (selectedTicketNumbers.includes(num)) {
      setSelectedTicketNumbers((prev) => prev.filter((t) => t !== num));
    } else {
      setSelectedTicketNumbers((prev) => [...prev, num]);
    }
  };

  const handleQuickPick = () => {
    const available = bookingTickets.filter((t) => t.available && !selectedTicketNumbers.includes(t.number));
    if (available.length < 5) {
      addToast('error', 'Limit Exceeded', 'Not enough available tickets in this series batch.');
      return;
    }
    const picked: string[] = [];
    for (let i = 0; i < 5; i++) {
      const randIdx = Math.floor(Math.random() * available.length);
      const chosen = available.splice(randIdx, 1)[0];
      picked.push(chosen.number);
    }
    setSelectedTicketNumbers((prev) => [...prev, ...picked]);
    addToast('success', 'Quick Pick Successful', 'Added 5 random lucky numbers to your order summary.');
  };

  const handleClearSelectedTickets = () => {
    setSelectedTicketNumbers([]);
  };

  // --- Order placement flow ---
  const handleProceedToCart = () => {
    if (selectedTicketNumbers.length === 0) return;
    setPromoCode('');
    setPromoDiscount(0);
    setUploadedScreenshot(null);
    setPaymentMethod('Online');
    setCurrentView('cart');
  };

  const handleApplyPromoCode = () => {
    const activePromoCode = (settings.promoCode || 'DIWALI25').trim().toUpperCase();
    const activeDiscount = settings.promoDiscount ?? 50;
    if (promoCode.trim().toUpperCase() === activePromoCode) {
      setPromoDiscount(activeDiscount);
      addToast('success', 'Promo Code Applied', `Successfully unlocked ₹${activeDiscount} discount on your order.`);
    } else {
      setPromoDiscount(0);
      addToast('error', 'Invalid Code', `The promo code entered is expired or incorrect. Try: ${activePromoCode}`);
    }
  };

  const handleProceedToPayment = () => {
    setCurrentView('payment');
  };

  const handleScreenshotDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      const file = files[0];
      const reader = new FileReader();
      reader.onload = () => {
        setUploadedScreenshot(reader.result as string);
        addToast('success', 'Screenshot Uploaded', 'Transaction screenshot successfully validated.');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleScreenshotSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      const file = files[0];
      const reader = new FileReader();
      reader.onload = () => {
        setUploadedScreenshot(reader.result as string);
        addToast('success', 'Screenshot Uploaded', 'Transaction screenshot successfully validated.');
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePlaceOrder = () => {
    if (!bookingLottery) return;
    setIsProcessingPayment(true);

    setTimeout(() => {
      const orderAmount = (selectedTicketNumbers.length * bookingLottery.ticketPrice) - promoDiscount;
      const finalAmount = orderAmount < 0 ? 0 : orderAmount;

      const newOrder: Order = {
        id: "ORD-" + Math.floor(10000 + Math.random() * 90000),
        userId: currentUser?.id || "anonymous",
        userEmail: currentUser?.email || "anonymous@gmail.com",
        userName: currentUser?.name || "Guest User",
        lotteryId: bookingLottery.id,
        lotteryName: bookingLottery.name,
        drawDate: bookingDrawDate,
        selectedSeries: bookingSeries,
        ticketNumbers: [...selectedTicketNumbers],
        totalAmount: finalAmount,
        paymentMethod: paymentMethod,
        paymentStatus: paymentMethod === 'Online' ? 'Approved' : 'Pending',
        resultStatus: 'Waiting',
        prizeAmount: '—',
        bookingDate: new Date().toISOString().replace('T', ' ').substring(0, 16)
      };

      const updatedOrders = [newOrder, ...orders];
      setOrders(updatedOrders);
      LocalDatabase.saveOrders(updatedOrders);

      // Decrement ticket inventory in database
      const updatedLotteries = lotteries.map((l) => {
        if (l.id === bookingLottery.id) {
          return { ...l, soldCount: l.soldCount + selectedTicketNumbers.length };
        }
        return l;
      });
      setLotteries(updatedLotteries);
      LocalDatabase.saveLotteries(updatedLotteries);

      setLastPlacedOrder(newOrder);
      setIsProcessingPayment(false);
      setSelectedTicketNumbers([]);
      setCurrentView('success');
      addToast('success', 'Order Confirmed', `Successfully purchased ${newOrder.ticketNumbers.length} tickets.`);
    }, 2000);
  };

  // --- Results Gallery Navigation ---
  const handleNextResult = () => {
    if (results.length <= 1) return;
    setResultsIndex((prev) => (prev + 1) % results.length);
  };

  const handlePrevResult = () => {
    if (results.length <= 1) return;
    setResultsIndex((prev) => (prev - 1 + results.length) % results.length);
  };

  // --- Admin Methods ---
  const handleCreateLottery = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLottery.name || !newLottery.firstPrize || !newLottery.drawDate || !newLottery.salesCloseTime) {
      addToast('error', 'Incomplete Form', 'Please complete all required fields.');
      return;
    }

    if (editingLotteryId) {
      // Edit existing
      const updated = lotteries.map((l) => {
        if (l.id === editingLotteryId) {
          return {
            ...l,
            name: newLottery.name || '',
            category: newLottery.category || 'weekly',
            firstPrize: newLottery.firstPrize || '',
            drawDate: newLottery.drawDate || '',
            salesCloseTime: newLottery.salesCloseTime || '',
            ticketPrice: Number(newLottery.ticketPrice) || 20,
            description: newLottery.description || ''
          } as Lottery;
        }
        return l;
      });
      setLotteries(updated);
      LocalDatabase.saveLotteries(updated);
      setEditingLotteryId(null);
      addToast('success', 'Lottery Updated', 'Successfully saved draw changes.');
    } else {
      // Add new
      const generatedId = (newLottery.name || '').toLowerCase().replace(/[^a-z0-9]/g, '-');
      const fresh: Lottery = {
        id: generatedId,
        name: newLottery.name || '',
        category: (newLottery.category as any) || 'weekly',
        firstPrize: newLottery.firstPrize || '',
        drawDate: newLottery.drawDate || '',
        salesCloseTime: newLottery.salesCloseTime || '',
        ticketPrice: Number(newLottery.ticketPrice) || 20,
        status: 'active',
        description: newLottery.description || 'Certified Government Bumper Draw.',
        series: ["5", "10", "25", "50", "100"],
        soldCount: 0,
        totalCount: 5000
      };
      const updated = [...lotteries, fresh];
      setLotteries(updated);
      LocalDatabase.saveLotteries(updated);
      addToast('success', 'Lottery Created', 'New active draw successfully registered.');
    }

    // Reset Form
    setNewLottery({
      name: '', category: 'weekly', firstPrize: '', drawDate: '', salesCloseTime: '', ticketPrice: 20, description: ''
    });
  };

  const handleEditLotteryTrigger = (lottery: Lottery) => {
    setNewLottery(lottery);
    setEditingLotteryId(lottery.id);
  };

  const handleToggleLotteryStatus = (lotteryId: string) => {
    const updated = lotteries.map((l) => {
      if (l.id === lotteryId) {
        return { ...l, status: l.status === 'active' ? 'inactive' : 'active' } as Lottery;
      }
      return l;
    });
    setLotteries(updated);
    LocalDatabase.saveLotteries(updated);
    addToast('success', 'Status Switched', 'Successfully updated draw visibility.');
  };

  const handleDeleteLottery = (lotteryId: string) => {
    const updated = lotteries.filter((l) => l.id !== lotteryId);
    setLotteries(updated);
    LocalDatabase.saveLotteries(updated);
    addToast('success', 'Lottery Deleted', 'Draw successfully removed from platform listings.');
  };

  const handleAddWinner = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWinner.winnerName || !newWinner.lotteryName || !newWinner.prizeAmount || !newWinner.ticketNumber) {
      addToast('error', 'Validation Error', 'All fields are required.');
      return;
    }
    const fresh: Winner = {
      id: "w-" + Date.now(),
      winnerName: newWinner.winnerName || '',
      lotteryName: newWinner.lotteryName || '',
      prizeAmount: newWinner.prizeAmount || '',
      winningDate: newWinner.winningDate || new Date().toISOString().substring(0, 10),
      ticketNumber: newWinner.ticketNumber || ''
    };
    const updated = [fresh, ...winners];
    setWinners(updated);
    LocalDatabase.saveWinners(updated);
    setNewWinner({ winnerName: '', lotteryName: '', prizeAmount: '', winningDate: '', ticketNumber: '' });
    addToast('success', 'Winner Added', 'Successfully updated the public Winners Hall of Fame board.');
  };

  const handleUpdateOrderStatus = (orderId: string, status: 'Approved' | 'Rejected') => {
    const updated = orders.map((o) => {
      if (o.id === orderId) {
        return { ...o, paymentStatus: status } as Order;
      }
      return o;
    });
    setOrders(updated);
    LocalDatabase.saveOrders(updated);
    addToast('success', 'Status Saved', `Successfully marked order ${orderId} as ${status}.`);
  };

  const handleUpdateSettings = (e: React.FormEvent) => {
    e.preventDefault();
    LocalDatabase.saveSettings(settings);
    addToast('success', 'Settings Saved', 'System configurations successfully updated.');
  };

  // --- Derived Calculations for Stats ---
  const activeDrawsCount = lotteries.filter((l) => l.status === 'active').length;
  const pendingPaymentsCount = orders.filter((o) => o.paymentStatus === 'Pending').length;
  const totalSalesRevenue = orders
    .filter((o) => o.paymentStatus === 'Approved')
    .reduce((sum, o) => sum + o.totalAmount, 0);

  // Admin Chart Mock Datapoints
  const chartData = [
    { name: 'Mon', sales: 12000 },
    { name: 'Tue', sales: 19000 },
    { name: 'Wed', sales: 15000 },
    { name: 'Thu', sales: 28000 },
    { name: 'Fri', sales: 34000 },
    { name: 'Sat', sales: 42000 },
    { name: 'Sun', sales: 38000 },
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans flex flex-col justify-between selection:bg-blue-500 selection:text-white" id="app-root">
      
      {/* Dynamic View Router */}
      {(() => {
        // If they are on any client screen
        if (['home', 'lotteries', 'booking', 'ticket-select', 'cart', 'payment', 'success', 'results', 'winners', 'tickets', 'login', 'otp', 'faq'].indexOf(currentView) > -1) {
          return (
            <div className="flex flex-col min-h-screen">
              <Navbar 
                currentView={currentView} 
                onNavigate={handleNavigate} 
                user={currentUser} 
                onSignOut={handleSignOut} 
                lang={lang}
                onLanguageChange={(l) => {
                  setLang(l);
                  localStorage.setItem('sl_lang', l);
                }}
              />
              
              <main className="flex-1 flex flex-col">
                {currentView === 'home' && (
                  <HomeView 
                    lotteries={lotteries} 
                    winners={winners}
                    results={results}
                    onSelectLottery={handleSelectLotteryForBooking}
                    onNavigate={handleNavigate}
                    settings={settings}
                    lang={lang}
                  />
                )}

                {currentView === 'lotteries' && (
                  <LotteriesView 
                    lotteries={lotteries}
                    onSelect={handleSelectLotteryForBooking}
                    lang={lang}
                  />
                )}

                {(currentView === 'booking' || currentView === 'ticket-select') && bookingLottery && (
                  <BookingView
                    lottery={bookingLottery}
                    activeSeries={bookingSeries}
                    onChangeSeries={handleSeriesChange}
                    activeDrawDate={bookingDrawDate}
                    onChangeDrawDate={handleDrawDateChange}
                    tickets={bookingTickets}
                    selectedTickets={selectedTicketNumbers}
                    onToggleTicket={handleToggleTicketNumber}
                    onQuickPick={handleQuickPick}
                    onClear={handleClearSelectedTickets}
                    onProceed={handleProceedToCart}
                    lang={lang}
                  />
                )}

                {currentView === 'cart' && bookingLottery && (
                  <CartView
                    lottery={bookingLottery}
                    tickets={selectedTicketNumbers}
                    series={bookingSeries}
                    drawDate={bookingDrawDate}
                    promoCode={promoCode}
                    setPromoCode={setPromoCode}
                    onApplyPromo={handleApplyPromoCode}
                    promoDiscount={promoDiscount}
                    onProceed={handleProceedToPayment}
                    onBack={() => handleNavigate('booking')}
                    onRemoveTicket={(ticketNum) => {
                      setSelectedTicketNumbers((prev) => prev.filter((t) => t !== ticketNum));
                    }}
                  />
                )}

                {currentView === 'payment' && bookingLottery && (
                  <PaymentView
                    lottery={bookingLottery}
                    tickets={selectedTicketNumbers}
                    series={bookingSeries}
                    drawDate={bookingDrawDate}
                    promoDiscount={promoDiscount}
                    paymentMethod={paymentMethod}
                    setPaymentMethod={setPaymentMethod}
                    screenshot={uploadedScreenshot}
                    onScreenshotSelect={handleScreenshotSelect}
                    onScreenshotDrop={handleScreenshotDrop}
                    onPlaceOrder={handlePlaceOrder}
                    isProcessing={isProcessingPayment}
                    onBack={() => handleNavigate('cart')}
                  />
                )}

                {currentView === 'success' && (
                  <SuccessView
                    order={lastPlacedOrder}
                    onNavigateToTickets={() => handleNavigate('tickets')}
                    onNavigateToHome={goHome}
                  />
                )}

                {currentView === 'results' && (
                  <ResultsView results={results} lang={lang} />
                )}

                {currentView === 'winners' && (
                  <WinnersView winners={winners} />
                )}

                {currentView === 'tickets' && (
                  <MyTicketsView orders={orders} lang={lang} />
                )}

                {currentView === 'login' && (
                  <LoginView onGoogleSignIn={handleGoogleLogin} />
                )}

                {currentView === 'faq' && (
                  <FaqView onBack={goHome} settings={settings} />
                )}
              </main>

              <Footer onNavigate={handleNavigate} lang={lang} />
            </div>
          );
        }

        // If they are in the Admin Panel
        if (currentView === 'admin') {
          return (
            <AdminLayout
              activeTab={adminTab}
              onChangeTab={setAdminTab}
              onExit={() => handleNavigate('home')}
              lang={lang}
              setLang={setLang}
            >
              <AdminView
                currentTab={adminTab}
                lotteries={lotteries}
                setLotteries={setLotteries}
                orders={orders}
                setOrders={setOrders}
                winners={winners}
                setWinners={setWinners}
                results={results}
                setResults={setResults}
                users={users}
                setUsers={setUsers}
                settings={settings}
                setSettings={setSettings}
                showToast={addToast}
                lang={lang}
                setLang={setLang}
              />
            </AdminLayout>
          );
        }

        return null;
      })()}

      {/* Persistent Toast Alert Overlay */}
      <ToastContainer toasts={toasts} removeToast={removeToast} />
    </div>
  );
};
