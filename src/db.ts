/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Interface definitions for the database tables
export interface Lottery {
  id: string;
  name: string;
  category: 'weekly' | 'monthly' | 'daily' | 'special' | 'yearly';
  firstPrize: string;
  drawDate: string;
  salesCloseTime: string; // e.g., "18:00"
  ticketPrice: number;
  status: 'active' | 'inactive';
  description: string;
  series: string[]; // e.g. ["5", "10", "25", "50", "100"]
  soldCount: number;
  totalCount: number;
}

export interface Order {
  id: string;
  userId: string;
  userEmail: string;
  userName: string;
  lotteryId: string;
  lotteryName: string;
  drawDate: string;
  selectedSeries: string;
  ticketNumbers: string[];
  totalAmount: number;
  paymentMethod: 'Online' | 'Cash';
  paymentStatus: 'Approved' | 'Pending' | 'Rejected';
  resultStatus: 'Won' | 'Lost' | 'Waiting';
  prizeAmount: string;
  bookingDate: string;
}

export interface Winner {
  id: string;
  winnerName: string;
  lotteryName: string;
  prizeAmount: string;
  winningDate: string;
  ticketNumber: string; // partially masked
  winnerImage?: string; // Optional image url
}

export interface Result {
  id: string;
  lotteryId: string;
  lotteryName: string;
  drawDate: string;
  imageUrl: string;
  imageUrls?: string[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  joinedDate: string;
  status: 'active' | 'suspended';
  role: 'CUSTOMER' | 'ADMIN';
}

export interface SystemSettings {
  adminQrCode: string; // Base64 or placeholder image
  upiId: string;
  supportNumber: string;
  businessAddress: string;
  businessHours: string;
  logoUrl: string;
  excludedCategories?: string[];
  statPrizesDisbursed?: string;
  statVerifiedWinners?: string;
  statSecurePayouts?: string;
  statLicensedTrust?: string;
  promoCode?: string;
  promoDiscount?: number;
}

// Initial Mock Data
const INITIAL_LOTTERIES: Lottery[] = [
  {
    id: "rajshree-evening",
    name: "Rajshree Evening",
    category: "daily",
    firstPrize: "₹10,00,000",
    drawDate: "2026-06-29",
    salesCloseTime: "18:30",
    ticketPrice: 10,
    status: "active",
    description: "Our popular daily evening draw with highly affordable tickets and high winning odds.",
    series: ["5", "10", "25", "50", "100"],
    soldCount: 3200,
    totalCount: 5000
  },
  {
    id: "rajshree-weekly-gold",
    name: "Rajshree Weekly Gold",
    category: "weekly",
    firstPrize: "₹25,00,000",
    drawDate: "2026-07-03",
    salesCloseTime: "16:00",
    ticketPrice: 20,
    status: "active",
    description: "Every Friday, stand a chance to secure the gold jackpot of ₹25 Lakhs.",
    series: ["5", "10", "25", "50", "100"],
    soldCount: 7800,
    totalCount: 10000
  },
  {
    id: "rajshree-monthly-mega",
    name: "Rajshree Monthly Mega",
    category: "monthly",
    firstPrize: "₹1,00,00,000",
    drawDate: "2026-07-01",
    salesCloseTime: "20:00",
    ticketPrice: 50,
    status: "active",
    description: "Our grand monthly blockbuster draw with a life-changing first prize of ₹1 Crore.",
    series: ["5", "10", "25", "50", "100"],
    soldCount: 15400,
    totalCount: 20000
  },
  {
    id: "shah-diwali-bumper",
    name: "Shah Diwali Bumper",
    category: "special",
    firstPrize: "₹5,00,00,000",
    drawDate: "2026-10-30",
    salesCloseTime: "15:00",
    ticketPrice: 100,
    status: "active",
    description: "The ultimate special event of the year with a colossal ₹5 Crore jackpot and premium entry.",
    series: ["5", "10", "25", "50", "100"],
    soldCount: 2200,
    totalCount: 5000
  },
  {
    id: "rajshree-baisakhi-special",
    name: "Rajshree Baisakhi Special",
    category: "special",
    firstPrize: "₹2,00,00,000",
    drawDate: "2026-08-15",
    salesCloseTime: "14:00",
    ticketPrice: 75,
    status: "active",
    description: "Celebrate Baisakhi with a spectacular prize pool and limited ticket runs.",
    series: ["5", "10", "25", "50", "100"],
    soldCount: 1100,
    totalCount: 3000
  }
];

const INITIAL_WINNERS: Winner[] = [
  {
    id: "w1",
    winnerName: "Rajesh Kumar",
    lotteryName: "Rajshree Monthly Mega",
    prizeAmount: "₹1,00,00,000",
    winningDate: "2026-06-01",
    ticketNumber: "25-849XX"
  },
  {
    id: "w2",
    winnerName: "Priya Sharma",
    lotteryName: "Rajshree Weekly Gold",
    prizeAmount: "₹25,00,000",
    winningDate: "2026-06-19",
    ticketNumber: "5-104XX"
  },
  {
    id: "w3",
    winnerName: "Amit Patel",
    lotteryName: "Rajshree Evening",
    prizeAmount: "₹10,00,000",
    winningDate: "2026-06-25",
    ticketNumber: "50-492XX"
  },
  {
    id: "w4",
    winnerName: "Sunita Reddy",
    lotteryName: "Rajshree Weekly Gold",
    prizeAmount: "₹5,00,000",
    winningDate: "2026-06-12",
    ticketNumber: "10-773XX"
  },
  {
    id: "w5",
    winnerName: "Karthik J.",
    lotteryName: "Rajshree Evening",
    prizeAmount: "₹2,00,000",
    winningDate: "2026-06-26",
    ticketNumber: "100-112XX"
  }
];

const INITIAL_RESULTS: Result[] = [
  {
    id: "r1",
    lotteryId: "rajshree-evening",
    lotteryName: "Rajshree Evening",
    drawDate: "2026-06-27",
    imageUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "r2",
    lotteryId: "rajshree-weekly-gold",
    lotteryName: "Rajshree Weekly Gold",
    drawDate: "2026-06-26",
    imageUrl: "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "r3",
    lotteryId: "rajshree-monthly-mega",
    lotteryName: "Rajshree Monthly Mega",
    drawDate: "2026-06-01",
    imageUrl: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=800&q=80"
  }
];

const INITIAL_USERS: User[] = [
  {
    id: "u1",
    name: "Rajesh Kumar",
    email: "rajesh.kumar@gmail.com",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80",
    joinedDate: "2025-10-12",
    status: "active",
    role: "CUSTOMER"
  },
  {
    id: "u2",
    name: "Priya Sharma",
    email: "priya.sharma@yahoo.com",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80",
    joinedDate: "2025-11-04",
    status: "active",
    role: "CUSTOMER"
  },
  {
    id: "u3",
    name: "Amit Patel",
    email: "amit.patel@outlook.com",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80",
    joinedDate: "2026-01-20",
    status: "active",
    role: "CUSTOMER"
  },
  {
    id: "u4",
    name: "Suresh Pillai",
    email: "suresh.pillai@gmail.com",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&h=150&q=80",
    joinedDate: "2026-03-15",
    status: "suspended",
    role: "ADMIN"
  }
];

const INITIAL_ORDERS: Order[] = [
  {
    id: "ORD-12849",
    userId: "u1",
    userEmail: "rajesh.kumar@gmail.com",
    userName: "Rajesh Kumar",
    lotteryId: "rajshree-monthly-mega",
    lotteryName: "Rajshree Monthly Mega",
    drawDate: "2026-06-01",
    selectedSeries: "25",
    ticketNumbers: ["84920", "84921", "84922"],
    totalAmount: 150,
    paymentMethod: "Online",
    paymentStatus: "Approved",
    resultStatus: "Won",
    prizeAmount: "₹1,00,00,000",
    bookingDate: "2026-05-28 14:22"
  },
  {
    id: "ORD-99042",
    userId: "u2",
    userEmail: "priya.sharma@yahoo.com",
    userName: "Priya Sharma",
    lotteryId: "rajshree-weekly-gold",
    lotteryName: "Rajshree Weekly Gold",
    drawDate: "2026-06-19",
    selectedSeries: "5",
    ticketNumbers: ["10452", "10453"],
    totalAmount: 40,
    paymentMethod: "Online",
    paymentStatus: "Approved",
    resultStatus: "Won",
    prizeAmount: "₹25,00,000",
    bookingDate: "2026-06-17 10:15"
  },
  {
    id: "ORD-34012",
    userId: "u3",
    userEmail: "amit.patel@outlook.com",
    userName: "Amit Patel",
    lotteryId: "rajshree-evening",
    lotteryName: "Rajshree Evening",
    drawDate: "2026-06-25",
    selectedSeries: "50",
    ticketNumbers: ["49208"],
    totalAmount: 10,
    paymentMethod: "Cash",
    paymentStatus: "Approved",
    resultStatus: "Won",
    prizeAmount: "₹10,00,000",
    bookingDate: "2026-06-24 18:45"
  },
  {
    id: "ORD-55091",
    userId: "u1",
    userEmail: "rajesh.kumar@gmail.com",
    userName: "Rajesh Kumar",
    lotteryId: "rajshree-weekly-gold",
    lotteryName: "Rajshree Weekly Gold",
    drawDate: "2026-07-03",
    selectedSeries: "100",
    ticketNumbers: ["38410", "38411", "38412"],
    totalAmount: 60,
    paymentMethod: "Cash",
    paymentStatus: "Pending",
    resultStatus: "Waiting",
    prizeAmount: "—",
    bookingDate: "2026-06-28 10:30"
  }
];

const INITIAL_SETTINGS: SystemSettings = {
  adminQrCode: "https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=upi://pay?pa=shahlottery@okaxis&pn=Shah%20Lottery%20Official&cu=INR",
  upiId: "shahlottery@okaxis",
  supportNumber: "+91 98765 43210",
  businessAddress: "12, Royal Plaza, MG Road, Mumbai, MH - 400001",
  businessHours: "9:00 AM - 9:00 PM (Monday to Saturday)",
  logoUrl: "",
  excludedCategories: [],
  statPrizesDisbursed: "₹847 Cr+",
  statVerifiedWinners: "3.2L+",
  statSecurePayouts: "100%",
  statLicensedTrust: "14+ Yrs",
  promoCode: "DIWALI25",
  promoDiscount: 50
};

// Database class to handle CRUD operations with localStorage
export class LocalDatabase {
  static getLotteries(): Lottery[] {
    const data = localStorage.getItem("sl_lotteries");
    if (!data) {
      localStorage.setItem("sl_lotteries", JSON.stringify(INITIAL_LOTTERIES));
      return INITIAL_LOTTERIES;
    }
    return JSON.parse(data);
  }

  static saveLotteries(lotteries: Lottery[]): void {
    localStorage.setItem("sl_lotteries", JSON.stringify(lotteries));
  }

  static getWinners(): Winner[] {
    const data = localStorage.getItem("sl_winners");
    if (!data) {
      localStorage.setItem("sl_winners", JSON.stringify(INITIAL_WINNERS));
      return INITIAL_WINNERS;
    }
    return JSON.parse(data);
  }

  static saveWinners(winners: Winner[]): void {
    localStorage.setItem("sl_winners", JSON.stringify(winners));
  }

  static getResults(): Result[] {
    const data = localStorage.getItem("sl_results");
    if (!data) {
      localStorage.setItem("sl_results", JSON.stringify(INITIAL_RESULTS));
      return INITIAL_RESULTS;
    }
    return JSON.parse(data);
  }

  static saveResults(results: Result[]): void {
    localStorage.setItem("sl_results", JSON.stringify(results));
  }

  static getUsers(): User[] {
    const data = localStorage.getItem("sl_users");
    if (!data) {
      localStorage.setItem("sl_users", JSON.stringify(INITIAL_USERS));
      return INITIAL_USERS;
    }
    return JSON.parse(data);
  }

  static saveUsers(users: User[]): void {
    localStorage.setItem("sl_users", JSON.stringify(users));
  }

  static getOrders(): Order[] {
    const data = localStorage.getItem("sl_orders");
    if (!data) {
      localStorage.setItem("sl_orders", JSON.stringify(INITIAL_ORDERS));
      return INITIAL_ORDERS;
    }
    return JSON.parse(data);
  }

  static saveOrders(orders: Order[]): void {
    localStorage.setItem("sl_orders", JSON.stringify(orders));
  }

  static getSettings(): SystemSettings {
    const data = localStorage.getItem("sl_settings");
    if (!data) {
      localStorage.setItem("sl_settings", JSON.stringify(INITIAL_SETTINGS));
      return INITIAL_SETTINGS;
    }
    return JSON.parse(data);
  }

  static saveSettings(settings: SystemSettings): void {
    localStorage.setItem("sl_settings", JSON.stringify(settings));
  }

  static getFeedbacks(): any[] {
    const data = localStorage.getItem("sl_user_feedback");
    if (!data) {
      return [];
    }
    return JSON.parse(data);
  }

  static saveFeedbacks(feedbacks: any[]): void {
    localStorage.setItem("sl_user_feedback", JSON.stringify(feedbacks));
  }

  // Generate dynamic ticket list for a series
  static generateTicketsForSeries(series: string, date: string): { number: string; available: boolean }[] {
    // Generate a list of ticket numbers based on series and date hash
    const hash = date.split('-').reduce((acc, char) => acc + char.charCodeAt(0), 0) + parseInt(series || "0");
    const tickets = [];
    for (let i = 0; i < 40; i++) {
      const numVal = (hash * 17 + i * 143) % 90000 + 10000;
      tickets.push({
        number: numVal.toString(),
        available: (numVal % 4 !== 0) // some are pre-sold for realism
      });
    }
    return tickets;
  }
}
