export interface TranslationSet {
  brandName: string;
  tagline: string;
  govAuth: string;
  heroTitle: string;
  heroTitleAccent: string;
  heroSubtitle: string;
  prizesDisbursed: string;
  verifiedWinners: string;
  securePayouts: string;
  licensedTrust: string;
  exploreTitle: string;
  exploreSubtitle: string;
  buyTicket: string;
  drawDate: string;
  ticketPrice: string;
  bunchTickets: string;
  drawTime: string;
  viewDetails: string;
  feedbackTitle: string;
  feedbackSubtitle: string;
  feedbackDesc: string;
  yourName: string;
  rating: string;
  message: string;
  submitFeedback: string;
  feedbackSuccess: string;
  submitAnother: string;
  home: string;
  browseDraws: string;
  drawResults: string;
  winners: string;
  myTickets: string;
  adminMode: string;
  signIn: string;
  signOut: string;
  language: string;
  selectBunch: string;
  selectDrawDate: string;
  clearSelection: string;
  quickPick: string;
  soldOut: string;
  available: string;
  selected: string;
  searchTicket: string;
  addToCart: string;
  ticketCount: string;
  subtotal: string;
  platformFee: string;
  gst: string;
  discount: string;
  total: string;
  applyPromo: string;
  enterPromo: string;
  promoApplied: string;
  invalidPromo: string;
  paymentInstructions: string;
  upiIdLabel: string;
  copyUpi: string;
  copied: string;
  scanQr: string;
  screenshotLabel: string;
  screenshotDesc: string;
  submittingOrder: string;
  confirmDeposit: string;
  orderSuccessTitle: string;
  orderSuccessDesc: string;
  orderSuccessAction: string;
  orderSuccessBack: string;
  myInventory: string;
  activeStubs: string;
  activeStubsDesc: string;
  allOrders: string;
  confirmed: string;
  pendingApproval: string;
  wonDraws: string;
  noTicketsFound: string;
  noTicketsFoundDesc: string;
  officialStub: string;
  seriesPrefix: string;
  bookingDate: string;
  totalPaid: string;
  yourTicketNumbers: string;
  awaitingAdmin: string;
  noPrize: string;
  totalWon: string;
  pastResultsTitle: string;
  pastResultsDesc: string;
  downloadSheet: string;
  zoomImage: string;
  normalView: string;
  noResultsDate: string;
  certDisclaimer: string;
  recentWinnersTitle: string;
  recentWinnersDesc: string;
  congrats: string;
  prizeCategory: string;
  location: string;
  faqTitle: string;
  faqDesc: string;
  faqSubtitle: string;
  supportHours: string;
  contactSupport: string;
  only3MonthsTicketsShown: string;
}

export const translations: Record<'en' | 'mr', TranslationSet> = {
  en: {
    brandName: "Shah Lottery",
    tagline: "Luck Meets Trust",
    govAuth: "Government Authorized Lottery Platform",
    heroTitle: "Your Trusted Gateway to",
    heroTitleAccent: "Crores in Prizes",
    heroSubtitle: "Buy genuine digital lottery tickets safely and securely. Authorized by the government, verified payouts, and secure distributions nationwide.",
    prizesDisbursed: "Prizes Disbursed",
    verifiedWinners: "Verified Winners",
    securePayouts: "Secure Payouts",
    licensedTrust: "Licensed Trust",
    exploreTitle: "Explore Active Lotteries",
    exploreSubtitle: "Select any active live draw, choose your lucky ticket series, and play to win crores.",
    buyTicket: "Buy Ticket",
    drawDate: "Draw Date",
    ticketPrice: "Ticket Price",
    bunchTickets: "Bunch Tickets",
    drawTime: "Draw Time",
    viewDetails: "View Details",
    feedbackTitle: "Your Opinion Matters",
    feedbackSubtitle: "Give Us Your Feedback",
    feedbackDesc: "Have suggestions or won a prize? We would love to hear about your experience with Shah Lottery!",
    yourName: "Your Name",
    rating: "Rating",
    message: "Your Review / Message",
    submitFeedback: "Submit Feedback",
    feedbackSuccess: "Feedback Submitted Successfully!",
    submitAnother: "Submit another response",
    home: "Home",
    browseDraws: "Browse Draws",
    drawResults: "Draw Results",
    winners: "Winners",
    myTickets: "My Tickets",
    adminMode: "Admin Mode",
    signIn: "Sign In",
    signOut: "Sign Out",
    language: "Language",
    selectBunch: "Select Bunch (Required)",
    selectDrawDate: "Select Draw Date (Required)",
    clearSelection: "Clear Selection",
    quickPick: "Quick Pick 5",
    soldOut: "Sold Out",
    available: "Available",
    selected: "Selected",
    searchTicket: "Search ticket number...",
    addToCart: "Add Selected Tickets to Cart",
    ticketCount: "tickets selected",
    subtotal: "Subtotal",
    platformFee: "Platform Handling Fee",
    gst: "GST (28% Govt tax)",
    discount: "Promo Discount",
    total: "Total Amount",
    applyPromo: "Apply",
    enterPromo: "Enter Promo Code",
    promoApplied: "Promo applied!",
    invalidPromo: "Invalid Code",
    paymentInstructions: "Scan QR or send UPI payment of",
    upiIdLabel: "Official Business UPI Address",
    copyUpi: "Copy UPI ID",
    copied: "Copied!",
    scanQr: "Scan Admin Payment QR Code",
    screenshotLabel: "Upload payment proof screenshot",
    screenshotDesc: "Drag and drop or click to upload receipt image (JPEG/PNG)",
    submittingOrder: "Verifying and Placing Order...",
    confirmDeposit: "Confirm and Submit Deposit Receipt",
    orderSuccessTitle: "Order Submitted Successfully!",
    orderSuccessDesc: "Our admin panel is verifying your payment. Your ticket stubs will activate in under 30 minutes.",
    orderSuccessAction: "View My Tickets Inventory",
    orderSuccessBack: "Back to Home",
    myInventory: "My Inventory",
    activeStubs: "Active Digital Ticket Stubs",
    activeStubsDesc: "Review your ticket numbers, payment clearances and draw statuses.",
    allOrders: "All orders",
    confirmed: "Confirmed",
    pendingApproval: "Pending approval",
    wonDraws: "Won draws 🏆",
    noTicketsFound: "No ticket orders found",
    noTicketsFoundDesc: "You don't have any tickets under the selected tab currently.",
    officialStub: "Official Ticket Stub",
    seriesPrefix: "Series Prefix",
    bookingDate: "Booking Date",
    totalPaid: "Total Paid",
    yourTicketNumbers: "Your Ticket Numbers",
    awaitingAdmin: "Awaiting Admin",
    noPrize: "No Prize",
    totalWon: "Total Won",
    pastResultsTitle: "Draw Result Board",
    pastResultsDesc: "Search exact past bumper or daily draw result sheets by date.",
    downloadSheet: "Download Sheet",
    zoomImage: "Zoom Image",
    normalView: "Normal View",
    noResultsDate: "No results posted for this date",
    certDisclaimer: "* All results are certified and countersigned by authorized government judges during the live recorded draw.",
    recentWinnersTitle: "Recent Prize Winners",
    recentWinnersDesc: "Our verified daily draw and bumper prize winners list. Payouts processed instantly.",
    congrats: "Congratulations to all winners!",
    prizeCategory: "Prize Category",
    location: "Location",
    faqTitle: "Learn More",
    faqDesc: "Frequently Asked Questions",
    faqSubtitle: "Do you have any questions? Here are the most frequently asked queries.",
    supportHours: "Our state lottery support desk is open from 10:00 AM to 7:00 PM for verification queries and direct prize payout procedures.",
    contactSupport: "Contact Support",
    only3MonthsTicketsShown: "Note: As per requirements, only tickets from the past 3 months are shown below."
  },
  mr: {
    brandName: "शाह लॉटरी",
    tagline: "नशीब आणि विश्वास",
    govAuth: "शासकीय अधिकृत लॉटरी प्लॅटफॉर्म",
    heroTitle: "तुमचे विश्वसनीय प्रवेशद्वार",
    heroTitleAccent: "करोडोंच्या बक्षिसांचे",
    heroSubtitle: "अधिकृत डिजिटल लॉटरी तिकीट सुरक्षितपणे खरेदी करा. सरकारी मान्यताप्राप्त, खात्रीशीर पेआउट्स आणि संपूर्ण देशात सुरक्षित वितरण.",
    prizesDisbursed: "वितरित बक्षिसे",
    verifiedWinners: "सत्यापित विजेते",
    securePayouts: "सुरक्षित पेआउट्स",
    licensedTrust: "परवानाधारक विश्वास",
    exploreTitle: "सक्रिय लॉटरी शोधा",
    exploreSubtitle: "कोणताही सक्रिय लाईव्ह ड्रॉ निवडा, तुमची भाग्यवान तिकीट मालिका निवडा आणि करोडो जिंका.",
    buyTicket: "तिकीट खरेदी करा",
    drawDate: "ड्रॉ तारीख",
    ticketPrice: "तिकीट किंमत",
    bunchTickets: "बंच तिकिटे",
    drawTime: "ड्रॉ वेळ",
    viewDetails: "तपशील पहा",
    feedbackTitle: "तुमचे मत महत्त्वाचे आहे",
    feedbackSubtitle: "आम्हाला तुमचा अभिप्राय द्या",
    feedbackDesc: "तुमच्याकडे काही सूचना आहेत किंवा तुम्ही बक्षीस जिंकले आहे? आम्हाला शाह लॉटरीबद्दलचा तुमचा अनुभव ऐकायला आवडेल!",
    yourName: "तुमचे नाव",
    rating: "रेटिंग",
    message: "तुमचे पुनरावलोकन / संदेश",
    submitFeedback: "अभिप्राय सबमिट करा",
    feedbackSuccess: "अभिप्राय यशस्वीरित्या सबमिट केला गेला!",
    submitAnother: "दुसरे उत्तर सबमिट करा",
    home: "मुख्यपृष्ठ",
    browseDraws: "ड्रॉ शोधा",
    drawResults: "ड्रॉ निकाल",
    winners: "विजेते",
    myTickets: "माझी तिकिटे",
    adminMode: "अॅडमिन मोड",
    signIn: "साइन इन",
    signOut: "साइन आउट",
    language: "भाषा",
    selectBunch: "बंच निवडा (अनिवार्य)",
    selectDrawDate: "ड्रॉ तारीख निवडा (अनिवार्य)",
    clearSelection: "निवड साफ करा",
    quickPick: "क्विक पिक ५",
    soldOut: "विकले गेले",
    available: "उपलब्ध",
    selected: "निवडलेले",
    searchTicket: "तिकीट क्रमांक शोधा...",
    addToCart: "निवडलेली तिकिटे कार्टमध्ये जोडा",
    ticketCount: "तिकिटे निवडली",
    subtotal: "एकूण रक्कम",
    platformFee: "प्लॅटफॉर्म हाताळणी शुल्क",
    gst: "जीएसटी (२८% सरकारी कर)",
    discount: "प्रोमो सवलत",
    total: "देय एकूण रक्कम",
    applyPromo: "लागू करा",
    enterPromo: "प्रोमो कोड प्रविष्ट करा",
    promoApplied: "प्रोमो लागू झाला!",
    invalidPromo: "अवैध कोड",
    paymentInstructions: "QR स्कॅन करा किंवा UPI पेमेंट पाठवा",
    upiIdLabel: "अधिकृत व्यावसायिक UPI पत्ता",
    copyUpi: "UPI आयडी कॉपी करा",
    copied: "कॉपी केले!",
    scanQr: "अॅडमिन पेमेंट QR कोड स्कॅन करा",
    screenshotLabel: "पेमेंट पुराव्याचा स्क्रीनशॉट अपलोड करा",
    screenshotDesc: "पावतीची प्रतिमा अपलोड करण्यासाठी ड्रॅग आणि ड्रॉप करा किंवा क्लिक करा (JPEG/PNG)",
    submittingOrder: "पडताळणी आणि ऑर्डर सबमिट केली जात आहे...",
    confirmDeposit: "ठेव पावतीची पुष्टी करा आणि सबमिट करा",
    orderSuccessTitle: "ऑर्डर यशस्वीरित्या सबमिट केली!",
    orderSuccessDesc: "आमचे अॅडमिन पॅनेल तुमच्या पेमेंटची पडताळणी करत आहे. तुमची तिकिटे ३० मिनिटांपेक्षा कमी वेळात सक्रिय होतील.",
    orderSuccessAction: "माझी तिकिटे पहा",
    orderSuccessBack: "मुख्यपृष्ठावर जा",
    myInventory: "माझा साठा",
    activeStubs: "सक्रिय डिजिटल तिकीट स्टब्स",
    activeStubsDesc: "तुमचे तिकीट क्रमांक, पेमेंट मंजुरी आणि ड्रॉ स्थितीचे पुनरावलोकन करा.",
    allOrders: "सर्व ऑर्डर्स",
    confirmed: "पुष्टीकृत",
    pendingApproval: "मंजुरीची प्रतीक्षा",
    wonDraws: "जिंकलेले ड्रॉ 🏆",
    noTicketsFound: "कोणतीही तिकीट ऑर्डर्स आढळली नाहीत",
    noTicketsFoundDesc: "तुमच्याकडे सध्या निवडलेल्या टॅबमध्ये कोणतीही तिकिटे नाहीत.",
    officialStub: "अधिकृत तिकीट स्टब",
    seriesPrefix: "मालिका उपसर्ग",
    bookingDate: "बुकिंग तारीख",
    totalPaid: "एकूण भरले",
    yourTicketNumbers: "तुमचे तिकीट क्रमांक",
    awaitingAdmin: "अॅडमिन मंजुरीची प्रतीक्षा",
    noPrize: "बक्षीस नाही",
    totalWon: "एकूण जिंकले",
    pastResultsTitle: "ड्रॉ निकाल फलक",
    pastResultsDesc: "तारखेनुसार अचूक मागील बंपर किंवा दैनिक ड्रॉ निकाल पत्रक शोधा.",
    downloadSheet: "निकाल पत्रक डाउनलोड करा",
    zoomImage: "झूम प्रतिमा",
    normalView: "सामान्य पहा",
    noResultsDate: "या तारखेसाठी कोणतेही निकाल घोषित केलेले नाहीत",
    certDisclaimer: "* सर्व निकाल लाईव्ह रेकॉर्ड केलेल्या ड्रॉ दरम्यान अधिकृत सरकारी न्यायाधीशांद्वारे प्रमाणित आणि स्वाक्षरी केलेले आहेत.",
    recentWinnersTitle: "अलीकडील बक्षीस विजेते",
    recentWinnersDesc: "आमची सत्यापित दैनिक ड्रॉ आणि बंपर बक्षीस विजेत्यांची यादी. पेमेंट त्वरित वितरित केले जाते.",
    congrats: "सर्व विजेत्यांचे हार्दिक अभिनंदन!",
    prizeCategory: "बक्षीस श्रेणी",
    location: "स्थान",
    faqTitle: "अधिक जाणून घ्या",
    faqDesc: "सतत विचारले जाणारे प्रश्न",
    faqSubtitle: "तुमच्याकडे काही प्रश्न आहेत का? येथे सर्वात वारंवार विचारले जाणारे प्रश्न आहेत.",
    supportHours: "आमचे राज्य लॉटरी समर्थन केंद्र पडताळणी प्रश्न आणि थेट बक्षीस पेआउट प्रक्रियेसाठी सकाळी १०:०० ते संध्याकाळी ७:०० वाजेपर्यंत सुरू असते.",
    contactSupport: "समर्थन संपर्क",
    only3MonthsTicketsShown: "टीप: आवश्यकतेनुसार, खाली केवळ मागील ३ महिन्यांतील तिकिटे दाखवली आहेत."
  }
};

export const translateDynamic = (text: string, lang: 'en' | 'mr'): string => {
  if (lang === 'en') return text;
  
  const dict: Record<string, string> = {
    // Lottery Names
    "Rajshree Evening": "राजश्री संध्याकाळ",
    "Rajshree Weekly Gold": "राजश्री साप्ताहिक सुवर्ण",
    "Rajshree Monthly Mega": "राजश्री मासिक मेगा",
    "Shah Diwali Bumper": "शाह दिवाळी बंपर",
    "Rajshree Baisakhi Special": "राजश्री बैसाखी विशेष",
    
    // Categories
    "daily": "दैनिक सोडत",
    "weekly": "साप्ताहिक बंपर",
    "monthly": "मासिक मेगा",
    "yearly": "वार्षिक सुपर बंपर",
    "special": "विशेष बंपर",
    "all": "सर्व सोडती",
    "All draws": "सर्व सोडती",
    "Daily draws": "दैनिक सोडत",
    "Weekly Bumper": "साप्ताहिक बंपर",
    "Monthly Mega": "मासिक मेगा",
    "Yearly Super Bumper": "वार्षिक सुपर बंपर",
    "Special bumpers": "विशेष बंपर",
    
    // Descriptions
    "Our popular daily evening draw with highly affordable tickets and high winning odds.": "अत्यंत परवडणारी तिकिटे आणि जिंकण्याची दाट शक्यता असलेला आमचा लोकप्रिय दैनिक संध्याकाळचा ड्रॉ.",
    "Every Friday, stand a chance to secure the gold jackpot of ₹25 Lakhs.": "प्रत्येक शुक्रवारी, ₹२५ लाखांचे सुवर्ण जॅकपॉट मिळवण्याची सुवर्णसंधी.",
    "Our grand monthly blockbuster draw with a life-changing first prize of ₹1 Crore.": "जीवन बदलणारे ₹१ कोटींचे पहिले बक्षीस असलेला आमचा भव्य मासिक ब्लॉकबस्टर ड्रॉ.",
    "The ultimate special event of the year with a colossal ₹5 Crore jackpot and premium entry.": "भव्य ₹५ कोटींचे जॅकपॉट आणि प्रीमियम एंट्रीसह वर्षातील सर्वात मोठा विशेष सोहळा.",
    "Celebrate Baisakhi with a spectacular prize pool and limited ticket runs.": "भव्य बक्षीस पूल आणि मर्यादित तिकीट विक्रीसह बैसाखी साजरी करा.",
    
    // Winners & Statuses
    "Rajesh Kumar": "राजेश कुमार",
    "Priya Sharma": "प्रिया शर्मा",
    "Amit Patel": "अमित पटेल",
    "Sunita Reddy": "सुनीता रेड्डी",
    "Karthik J.": "कार्तिक जे.",
    "Suresh Pillai": "सुरेश पिल्लई",
    "Mumbai": "मुंबई",
    "Pune": "पुणे",
    "Nagpur": "नागपूर",
    "Nashik": "नाशिक",
    "Thane": "ठाणे",
    "active": "सक्रिय",
    "ended": "समाप्त",
    "Approved": "मंजूर",
    "Pending": "प्रलंबित",
    "Rejected": "अस्वीकृत",
    "Won": "जिंकले",
    "Lost": "हारले",
    "Waiting": "प्रतीक्षा"
  };

  // If match found, return it
  if (dict[text]) return dict[text];

  // Fallback pattern for partial matches or dynamic name formats (e.g. including series)
  let translated = text;
  Object.entries(dict).forEach(([enKey, mrVal]) => {
    translated = translated.replace(new RegExp(enKey, 'g'), mrVal);
  });
  
  return translated;
};

