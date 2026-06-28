# Shah Lottery — Complete Architecture Review & Implementation Roadmap

> Reviewed by: Senior Staff Engineer  
> Date: January 2026  
> Scope: Frontend-only phase — Production-ready React SPA for future Spring Boot integration

---

## 1. CURRENT PROJECT ANALYSIS

### 1.1 Existing Frontend Architecture

| Aspect | Current State | Assessment |
|--------|--------------|------------|
| **Framework** | Vite 6 + React 19 + TypeScript | ✅ Good foundation |
| **Styling** | Tailwind CSS v4 with custom brand tokens | ✅ Solid, keep |
| **Icons** | Lucide React | ✅ Good |
| **Charts** | Recharts | ✅ Keep for admin |
| **Animation** | Motion lib imported (barely used) | ⚠️ Underutilized |
| **State Management** | All state lifted to App.tsx (God component) | ❌ Critical anti-pattern |
| **Routing** | String-based `currentView` state | ❌ No URL routing, no deep links |
| **Data Layer** | localStorage via `LocalDatabase` class | ❌ No API service abstraction |
| **Forms** | Raw controlled inputs | ❌ No Zod, no React Hook Form |
| **Server State** | None (direct localStorage reads) | ❌ No TanStack Query |
| **Authentication** | Hardcoded mock user, no OAuth | ❌ Simulation only |
| **i18n** | Translation objects (en/mr) | ✅ Good foundation |
| **Responsive** | Generally responsive, some gaps | ⚠️ Needs polish |
| **Accessibility** | Minimal ARIA labels | ⚠️ Needs improvement |
| **Error Handling** | No error boundaries, no empty states in some views | ⚠️ Incomplete |

### 1.2 Existing Component Structure (24 files)

```
src/
├── App.tsx                 ← 688 lines, GOD COMPONENT (routes, state, handlers)
├── db.ts                   ← 446 lines (interfaces + localStorage CRUD + mock data)
├── translations.ts         ← 386 lines (en/mr translations)
├── index.css               ← 38 lines (fonts + brand tokens)
├── main.tsx                ← 11 lines (entry point)
└── components/
    ├── Navbar.tsx           ← 269 lines (responsive nav with mobile drawer)
    ├── Footer.tsx           ← 324 lines (includes PDF download generators)
    ├── HomeView.tsx         ← 326 lines (hero + stats + lotteries + feedback form)
    ├── HomeCarousel.tsx     ← 182 lines ⚠️ UNUSED (not imported in App.tsx)
    ├── Carousel.tsx         ← 251 lines (hero carousel for featured draws)
    ├── Countdown.tsx        ← 69 lines (live countdown timer)
    ├── LotteriesView.tsx    ← 194 lines (browse/filter draws)
    ├── BookingView.tsx      ← 389 lines (ticket selection + order summary)
    ├── LotteryBooking.tsx   ← 316 lines ⚠️ UNUSED (alternative booking component)
    ├── CartView.tsx         ← 190 lines (cart with promo code)
    ├── PaymentView.tsx      ← 316 lines (UPI QR + screenshot upload)
    ├── SuccessView.tsx      ← 176 lines (booking confirmation + receipt)
    ├── ResultsView.tsx      ← 178 lines (draw results gallery)
    ├── PastResults.tsx      ← 249 lines ⚠️ UNUSED (alternative results viewer)
    ├── WinnersView.tsx      ← 128 lines (winners hall of fame)
    ├── WinnersList.tsx      ← 170 lines ⚠️ UNUSED (alternative winners component)
    ├── MyTicketsView.tsx    ← 206 lines (customer order history)
    ├── MyTickets.tsx         ← 227 lines ⚠️ UNUSED (alternative tickets component)
    ├── LoginView.tsx        ← 62 lines (Google OAuth mock)
    ├── FaqView.tsx          ← 136 lines (accordion FAQs)
    ├── Toast.tsx            ← 74 lines (toast notification system)
    ├── AdminLayout.tsx      ← 119 lines (admin sidebar shell)
    ├── AdminPanel.tsx       ← 1009 lines ⚠️ UNUSED (alternative admin)
    └── AdminView.tsx        ← 1171 lines (complete admin dashboard)
```

**Total codebase: ~6,300+ lines across 24 components**

### 1.3 Existing Routing

- **No React Router** — navigation uses `currentView` string state in App.tsx
- Views: `home`, `lotteries`, `booking`, `ticket-select`, `cart`, `payment`, `success`, `results`, `winners`, `tickets`, `login`, `otp`, `faq`, `admin`
- **No URL changes** — browser URL never updates (no deep linking, no back button support)
- **No route guards** — admin pages accessible to everyone

### 1.4 Existing State Management

- **All state lives in App.tsx** (688 lines) — classic God Component anti-pattern
- 30+ `useState` hooks in a single component
- Handlers passed as props through 2-3 levels (prop drilling)
- No Context API, no state management library
- Database initialization via `useEffect` on mount
- Form state for admin scattered across App.tsx

### 1.5 Existing UI Strengths

1. ✅ Premium visual design — clean, modern card-based layouts
2. ✅ Brand color palette defined as CSS custom properties (`--color-brand-navy`, `--color-brand-gold`, etc.)
3. ✅ Consistent typography scale using Inter, Space Grotesk, JetBrains Mono
4. ✅ Well-designed lottery cards with progress bars
5. ✅ Good booking flow UX (series → date → tickets → cart → payment)
6. ✅ Admin dashboard has all required tabs with dark theme
7. ✅ Bilingual support (English + Marathi)
8. ✅ Government compliance elements (18+ badge, regulation downloads, disclaimers)
9. ✅ Footer with PDF download generators (impressive detail)
10. ✅ Toast notification system

### 1.6 Existing Technical Debt

| Priority | Issue | Impact |
|----------|-------|--------|
| **P0** | God component App.tsx (688 lines) | Unmaintainable |
| **P0** | No routing library | No deep links, broken back button |
| **P0** | No API service layer | Cannot swap to real backend |
| **P0** | localStorage as database | Not production-ready |
| **P1** | 5 unused components (HomeCarousel, WinnersList, MyTickets, PastResults, AdminPanel, LotteryBooking) | Dead code bloat |
| **P1** | Data models don't match HLD entity schema | Schema mismatch |
| **P1** | No form validation (Zod) | Data integrity risk |
| **P1** | No loading/skeleton states | Poor UX on slow networks |
| **P1** | No error boundaries | App crash on any component error |
| **P2** | Hardcoded UPI ID in components | Should come from settings API |
| **P2** | Admin accessible to all users | No role-based guards |
| **P2** | Countdown timer has mock fallback | Not production-ready |
| **P2** | No reservation timeout concept | Missing core business logic |
| **P2** | No profile page | HLD requirement |

---

## 2. GAP ANALYSIS — Current vs HLD

### 2.1 Data Model Gaps

| HLD Entity | Current State | Status |
|-----------|--------------|--------|
| `users` (id, google_sub, name, email, phone, role, status) | Partial — missing google_sub, phone, role enum (CUSTOMER/ADMIN/SUPER_ADMIN) | ⚠️ Needs Refactoring |
| `lotteries` (id, name, category, ticket_price, first_prize, second_prize, description, banner_url, status) | Partial — missing second_prize, banner_url; has extra fields (soldCount, totalCount, series) | ⚠️ Needs Refactoring |
| `lottery_draws` (id, lottery_id, draw_date, sales_close_time, status) | **Missing** — conflated with lotteries | ❌ Missing |
| `ticket_series` (id, draw_id, series_name, start_no, end_no) | **Missing** — series is just a string array on lottery | ❌ Missing |
| `tickets` (id, draw_id, series_id, ticket_number, status, price, reserved_by, reserved_until, sold_to, version) | **Missing** — tickets generated on-the-fly, no persistence | ❌ Missing |
| `orders` (id, user_id, booking_time, status, payment_status, total_amount, payment_method) | Partial — has extra fields, missing proper status enums | ⚠️ Needs Refactoring |
| `order_items` (id, order_id, ticket_id, price) | **Missing** — ticket numbers stored as string array | ❌ Missing |
| `payments` (id, order_id, amount, method, status, reference, screenshot_url, submitted_at, approved_at, approved_by) | **Missing** — payment data embedded in order | ❌ Missing |
| `results` (id, draw_id, result_image_url, published_at) | Partial — has imageUrls array (extra), missing published_at | ⚠️ Needs Refactoring |
| `winners` (id, result_id, user_id, ticket_id, prize_amount) | Partial — missing FKs (result_id, user_id, ticket_id) | ⚠️ Needs Refactoring |
| `settings` (id, upi_id, qr_code_url, business_name, support_email, support_phone) | Partial — has extra fields (stats, promo), missing support_email | ⚠️ Needs Refactoring |

### 2.2 Booking Flow Gaps

| HLD Step | Current | Gap |
|----------|---------|-----|
| Lottery → Draw | Lottery selected directly (no separate draw entity) | ❌ Draw entity missing |
| Draw → Series | Series from static array on lottery | ❌ Series entity missing |
| Series → Available Tickets | Tickets generated on-the-fly (40 random numbers) | ❌ No real ticket inventory |
| Reserve Ticket (Redis lock + DB SKIP LOCKED) | No reservation concept | ❌ Frontend should show reservation timer |
| 10-min TTL hold | No TTL timer | ❌ Must show countdown |
| Create Booking | Order created locally | ⚠️ Needs API abstraction |
| Payment submission | Screenshot upload works (local FileReader) | ⚠️ Needs Cloudinary abstraction |
| PENDING_APPROVAL status | Exists for Cash method, Online auto-approves | ❌ Online should also be PENDING |
| Admin Approval | Works in AdminView | ⚠️ Needs API abstraction |
| Ticket Confirmed | No status transition display | ❌ Booking timeline missing |

### 2.3 Customer Module Gaps

| Module | Status | Notes |
|--------|--------|-------|
| Home | ✅ Implemented | Hero, stats, featured lotteries, feedback |
| Lottery Listing | ✅ Implemented | Filter, sort, search |
| Lottery Details | ❌ Missing | No dedicated detail page per HLD |
| Booking | ⚠️ Partial | No draw/series entity separation |
| Payment | ⚠️ Partial | No UPI deep link, no booking timeline, no transaction ref field |
| Results | ✅ Implemented | Date filter, zoom, download |
| Winners | ✅ Implemented | Search, grid cards |
| My Tickets | ✅ Implemented | Tab filters, 3-month filter |
| Profile | ❌ Missing | No profile/account page |
| Google Login | ⚠️ Mock | Hardcoded user, no real OAuth flow |

### 2.4 Admin Module Gaps

| Module | Status | Notes |
|--------|--------|-------|
| Dashboard | ✅ Implemented | Stats cards + revenue chart |
| Lottery CRUD | ✅ Implemented | Create, edit, toggle, delete |
| Draw CRUD | ❌ Missing | Draws conflated with lotteries |
| Series CRUD | ❌ Missing | No series management |
| Ticket Management | ⚠️ Partial | Lock/unlock only, no real inventory |
| Bookings | ✅ Implemented | Approve/reject payments |
| Payments | ⚠️ Partial | No separate payment view with screenshot review |
| Results | ✅ Implemented | Upload image URLs |
| Winners | ✅ Implemented | Add/delete winners |
| Users | ✅ Implemented | Search, suspend/unsuspend |
| Settings | ✅ Implemented | UPI, support, stats, promo, category toggles |

---

## 3. FRONTEND REFACTORING PLAN

### 3.1 New Folder Structure

```
src/
├── main.tsx                          # Entry point
├── App.tsx                           # Router shell only (~30 lines)
├── index.css                         # Global styles + brand tokens (keep)
│
├── types/                            # TypeScript interfaces matching HLD schema
│   ├── index.ts                      # Re-exports
│   ├── user.types.ts                 # User, UserRole, UserStatus
│   ├── lottery.types.ts              # Lottery, LotteryDraw, TicketSeries, Ticket
│   ├── order.types.ts                # Order, OrderItem, OrderStatus, PaymentStatus
│   ├── payment.types.ts              # Payment, PaymentMethod, PaymentApprovalStatus
│   ├── result.types.ts               # Result
│   ├── winner.types.ts               # Winner
│   └── settings.types.ts             # SystemSettings
│
├── services/                         # API abstraction layer (Axios)
│   ├── api.ts                        # Axios instance with interceptors (JWT, base URL, error handling)
│   ├── auth.service.ts               # login, logout, refreshToken, getCurrentUser
│   ├── lottery.service.ts            # getLotteries, getLotteryById, getDraws, getSeries
│   ├── ticket.service.ts             # getAvailableTickets, reserveTickets
│   ├── booking.service.ts            # createBooking, getMyBookings, getBookingById
│   ├── payment.service.ts            # submitPayment, getPaymentSettings
│   ├── result.service.ts             # getResults, getResultsByDate
│   ├── winner.service.ts             # getWinners
│   ├── user.service.ts               # getProfile, updateProfile
│   ├── image.service.ts              # ImageStorageService (mock → Cloudinary swap)
│   └── admin/                        # Admin-specific API calls
│       ├── admin-lottery.service.ts
│       ├── admin-draw.service.ts
│       ├── admin-booking.service.ts
│       ├── admin-payment.service.ts
│       ├── admin-result.service.ts
│       ├── admin-winner.service.ts
│       ├── admin-user.service.ts
│       └── admin-settings.service.ts
│
├── mocks/                            # Mock API responses (replace services during dev)
│   ├── mock-data.ts                  # Seed data (migrated from db.ts)
│   ├── mock-handlers.ts              # Mock service implementations
│   └── delay.ts                      # Simulate network latency
│
├── hooks/                            # Custom React hooks
│   ├── useAuth.ts                    # Auth context consumer hook
│   ├── useLotteries.ts              # TanStack Query: lottery listing
│   ├── useDraws.ts                  # TanStack Query: draws for a lottery
│   ├── useTickets.ts                # TanStack Query: tickets for a draw/series
│   ├── useBookings.ts              # TanStack Query: user bookings
│   ├── useResults.ts               # TanStack Query: results
│   ├── useWinners.ts               # TanStack Query: winners
│   ├── usePaymentSettings.ts       # TanStack Query: payment QR/UPI config
│   ├── useReservationTimer.ts       # 10-min countdown for ticket holds
│   └── useToast.ts                  # Toast notification hook
│
├── context/                          # React Context providers
│   ├── AuthContext.tsx               # Auth state, token management, Google OAuth prep
│   └── ToastContext.tsx              # Global toast state
│
├── lib/                              # Utilities
│   ├── utils.ts                      # formatDate, formatCurrency, cn() helper
│   ├── constants.ts                  # API routes, status enums, config
│   └── validators.ts                # Zod schemas for forms
│
├── components/                       # Shared/reusable UI primitives
│   ├── ui/                           # Atomic design components
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Select.tsx
│   │   ├── Badge.tsx
│   │   ├── Card.tsx
│   │   ├── Modal.tsx
│   │   ├── Skeleton.tsx              # Loading skeleton
│   │   ├── EmptyState.tsx            # Configurable empty state
│   │   ├── ErrorBoundary.tsx         # Error boundary wrapper
│   │   └── ImageUpload.tsx           # Reusable drag-drop upload component
│   ├── layout/
│   │   ├── Navbar.tsx                # Refactored from current (keep design)
│   │   ├── Footer.tsx                # Refactored from current (keep design)
│   │   ├── CustomerLayout.tsx        # Navbar + main + footer shell
│   │   └── AdminLayout.tsx           # Refactored from current (keep design)
│   └── shared/
│       ├── Carousel.tsx              # Refactored (keep design)
│       ├── Countdown.tsx             # Refactored (keep design)
│       ├── Toast.tsx                 # Refactored (keep design)
│       ├── LotteryCard.tsx           # Extracted reusable card
│       ├── TicketBadge.tsx           # Ticket number chip
│       ├── PriceSummary.tsx          # Reusable billing breakdown
│       ├── BookingTimeline.tsx       # New: 4-step booking progress
│       ├── ReservationTimer.tsx      # New: 10-min hold countdown
│       └── StatusBadge.tsx           # Reusable status pill
│
├── pages/                            # Route-level page components
│   ├── customer/
│   │   ├── HomePage.tsx              # Refactored from HomeView
│   │   ├── LotteriesPage.tsx         # Refactored from LotteriesView
│   │   ├── LotteryDetailPage.tsx     # New: individual lottery detail
│   │   ├── BookingPage.tsx           # Refactored from BookingView
│   │   ├── CartPage.tsx              # Refactored from CartView
│   │   ├── PaymentPage.tsx           # Refactored from PaymentView
│   │   ├── BookingSuccessPage.tsx    # Refactored from SuccessView
│   │   ├── ResultsPage.tsx           # Refactored from ResultsView
│   │   ├── WinnersPage.tsx           # Refactored from WinnersView
│   │   ├── MyTicketsPage.tsx         # Refactored from MyTicketsView
│   │   ├── ProfilePage.tsx           # New: user profile
│   │   ├── LoginPage.tsx             # Refactored from LoginView
│   │   └── FaqPage.tsx               # Refactored from FaqView
│   └── admin/
│       ├── DashboardPage.tsx         # Extracted from AdminView
│       ├── LotteryManagementPage.tsx # Extracted from AdminView
│       ├── DrawManagementPage.tsx    # New
│       ├── SeriesManagementPage.tsx  # New
│       ├── TicketManagementPage.tsx  # Extracted from AdminView
│       ├── BookingsPage.tsx          # Extracted from AdminView
│       ├── PaymentsPage.tsx          # New: separate payment review
│       ├── ResultsPage.tsx           # Extracted from AdminView
│       ├── WinnersPage.tsx           # Extracted from AdminView
│       ├── UsersPage.tsx             # Extracted from AdminView
│       └── SettingsPage.tsx          # Extracted from AdminView
│
└── translations/                     # i18n (migrated from translations.ts)
    ├── en.ts
    └── mr.ts
```

### 3.2 Component Hierarchy

```
<App>
  <QueryClientProvider>          ← TanStack Query
    <AuthProvider>               ← Auth context
      <ToastProvider>            ← Toast context
        <BrowserRouter>          ← React Router v7
          <Routes>
            {/* Customer Routes */}
            <Route element={<CustomerLayout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/lotteries" element={<LotteriesPage />} />
              <Route path="/lotteries/:id" element={<LotteryDetailPage />} />
              <Route path="/booking/:drawId" element={<BookingPage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/payment/:bookingId" element={<PaymentPage />} />
              <Route path="/booking/success/:orderId" element={<BookingSuccessPage />} />
              <Route path="/results" element={<ResultsPage />} />
              <Route path="/winners" element={<WinnersPage />} />
              <Route path="/my-tickets" element={<MyTicketsPage />} />   ← Protected
              <Route path="/profile" element={<ProfilePage />} />         ← Protected
              <Route path="/login" element={<LoginPage />} />
              <Route path="/faq" element={<FaqPage />} />
            </Route>

            {/* Admin Routes — Protected (ADMIN role) */}
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<DashboardPage />} />
              <Route path="lotteries" element={<LotteryManagementPage />} />
              <Route path="draws" element={<DrawManagementPage />} />
              <Route path="series" element={<SeriesManagementPage />} />
              <Route path="tickets" element={<TicketManagementPage />} />
              <Route path="bookings" element={<BookingsPage />} />
              <Route path="payments" element={<PaymentsPage />} />
              <Route path="results" element={<ResultsPage />} />
              <Route path="winners" element={<WinnersPage />} />
              <Route path="users" element={<UsersPage />} />
              <Route path="settings" element={<SettingsPage />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </ToastProvider>
    </AuthProvider>
  </QueryClientProvider>
</App>
```

### 3.3 Routing Strategy

- **Library**: React Router v7 (latest stable)
- **URL structure**: Clean paths matching module names
- **Route guards**: `<ProtectedRoute>` wrapper checking auth state
- **Admin guard**: Additional role check (`ADMIN` or `SUPER_ADMIN`)
- **Scroll restoration**: Auto scroll to top on navigation
- **404 page**: Catch-all route

### 3.4 State Management Strategy

| State Type | Tool | Examples |
|-----------|------|---------|
| Server state | TanStack Query | Lotteries, orders, results, winners, users |
| Auth state | React Context | Current user, JWT token, role |
| UI state | Local useState/useReducer | Modals, filters, form inputs |
| Form state | React Hook Form + Zod | All admin CRUD forms, payment form |
| Toast state | React Context | Global notifications |
| URL state | React Router | Current page, route params |

### 3.5 API Layer Architecture

```typescript
// services/api.ts — Axios instance
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api/v1',
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' }
});

// Request interceptor: attach JWT
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Response interceptor: handle 401, refresh token
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      // Attempt refresh token flow
    }
    return Promise.reject(error);
  }
);
```

**API Endpoints (matching HLD)**:

| Method | Endpoint | Description |
|--------|---------|-------------|
| POST | `/api/v1/auth/google` | Google OAuth callback |
| POST | `/api/v1/auth/refresh` | Refresh JWT token |
| GET | `/api/v1/lotteries` | List active lotteries |
| GET | `/api/v1/lotteries/:id` | Lottery detail |
| GET | `/api/v1/lotteries/:id/draws` | Draws for a lottery |
| GET | `/api/v1/draws/:drawId/series` | Series for a draw |
| GET | `/api/v1/draws/:drawId/series/:seriesId/tickets` | Available tickets |
| POST | `/api/v1/bookings` | Create booking (reserve tickets) |
| GET | `/api/v1/bookings/my` | User's bookings |
| POST | `/api/v1/payments/submit` | Submit payment proof |
| GET | `/api/v1/settings/payment` | Payment QR/UPI settings |
| GET | `/api/v1/results` | Results listing |
| GET | `/api/v1/winners` | Winners listing |
| GET | `/api/v1/users/me` | Current user profile |
| PUT | `/api/v1/admin/payments/:id/approve` | Admin approve payment |
| PUT | `/api/v1/admin/payments/:id/reject` | Admin reject payment |
| ... | (full admin CRUD endpoints) | ... |

### 3.6 Authentication Flow (Frontend Preparation)

```
1. User clicks "Sign In with Google"
2. Frontend redirects to Google OAuth consent screen
3. Google returns authorization code to callback URL
4. Frontend sends code to POST /api/v1/auth/google
5. Backend validates, creates/finds user, returns { accessToken, refreshToken, user }
6. Frontend stores tokens in httpOnly cookie (via backend) or localStorage
7. AuthContext updates, UI refreshes
8. On 401: auto-refresh via /api/v1/auth/refresh
9. On refresh failure: redirect to login
```

**For this phase**: Mock the auth flow — simulate Google button click → set mock user in AuthContext. The service layer abstraction ensures zero UI changes when real Google OAuth is connected.

### 3.7 Responsive Strategy

| Breakpoint | Target | Approach |
|-----------|--------|----------|
| `< 640px` | Mobile | Single column, bottom nav consideration, smaller cards |
| `640-768px` | Tablet portrait | 2-column grids |
| `768-1024px` | Tablet landscape | Sidebar collapses in admin |
| `1024-1280px` | Laptop | Full layout |
| `> 1280px` | Desktop | Max-width containers (keep current 6xl) |

**Key improvements**:
- Admin sidebar: collapsible on tablet with hamburger
- Ticket grid: 2 cols mobile → 4 cols tablet → 6+ cols desktop
- Admin tables: horizontal scroll with sticky first column on mobile
- Navigation: mobile drawer (already exists, improve transitions)
- Cards: stack vertically on mobile

### 3.8 Reusable UI Components

Extract from existing code:
1. **LotteryCard** — from HomeView/LotteriesView (used in 3 places)
2. **PriceSummary** — from BookingView/CartView/PaymentView (used in 3 places)
3. **TicketBadge** — ticket number chip (used in 6+ places)
4. **StatusBadge** — payment/result status pill (used in 4 places)
5. **DateFormatter** — utility used everywhere

New components to create:
6. **Skeleton** — loading placeholder for all data views
7. **EmptyState** — configurable icon + title + description + action
8. **ErrorBoundary** — catch React component errors gracefully
9. **ImageUpload** — drag-drop with preview, progress, validation
10. **BookingTimeline** — 4-step booking progress indicator
11. **ReservationTimer** — 10-minute countdown with urgency styling
12. **Modal** — reusable modal for admin forms
13. **DataTable** — reusable admin table with sort/search/pagination

### 3.9 Performance Improvements

1. **Code splitting**: React.lazy() for admin pages (reduces initial bundle)
2. **Image optimization**: Lazy loading with loading="lazy" attribute
3. **Memoization**: React.memo for lottery cards, ticket grid items
4. **Virtual scrolling**: For ticket grids with 500+ items (future)
5. **Bundle analysis**: Tree-shake unused components (5 unused files = ~2000 dead lines)

---

## 4. BACKEND ARCHITECTURE PLAN (Design Only — Not Implemented)

### 4.1 Module Structure (Spring Boot Modular Monolith)

```
com.shahlottery/
├── auth/           # Google OAuth, JWT, Spring Security
├── lottery/        # Lottery, Draw, Series, Ticket
├── booking/        # Order, OrderItem, Reservation
├── payment/        # Payment submission, admin approval
├── result/         # Draw results, certificates
├── winner/         # Winners management
├── user/           # User profiles, admin user mgmt
├── settings/       # Business config (UPI, QR, etc.)
├── notification/   # Email via Resend (future)
├── common/         # Shared DTOs, exceptions, utils
└── config/         # Spring Security, CORS, Swagger
```

### 4.2 REST API Design

**Auth Module**:
| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/v1/auth/google` | Exchange Google auth code for JWT |
| POST | `/api/v1/auth/refresh` | Refresh access token |
| POST | `/api/v1/auth/logout` | Invalidate refresh token |

**Lottery Module**:
| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/v1/lotteries` | List lotteries (paginated, filterable) |
| GET | `/api/v1/lotteries/:id` | Lottery detail |
| GET | `/api/v1/lotteries/:id/draws` | Active draws for lottery |
| GET | `/api/v1/draws/:id` | Draw detail |
| GET | `/api/v1/draws/:id/series` | Series list for draw |
| GET | `/api/v1/draws/:id/series/:seriesId/tickets?status=AVAILABLE` | Available tickets |

**Booking Module**:
| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/v1/bookings` | Reserve tickets + create booking |
| GET | `/api/v1/bookings/my` | Current user's bookings |
| GET | `/api/v1/bookings/:id` | Booking detail |

**Payment Module**:
| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/v1/payments/submit` | Submit payment proof (multipart) |
| GET | `/api/v1/settings/payment` | Get payment QR/UPI config |

**Result Module**:
| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/v1/results` | Results listing (filterable by date) |
| GET | `/api/v1/results/:id` | Result detail |

**Winner Module**:
| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/v1/winners` | Winners listing (searchable) |

**User Module**:
| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/v1/users/me` | Current user profile |
| PUT | `/api/v1/users/me` | Update profile |

**Admin Endpoints** (all prefixed `/api/v1/admin/`):
| Method | Path | Description |
|--------|------|-------------|
| POST | `/admin/lotteries` | Create lottery |
| PUT | `/admin/lotteries/:id` | Update lottery |
| DELETE | `/admin/lotteries/:id` | Delete lottery |
| PATCH | `/admin/lotteries/:id/status` | Toggle active/inactive |
| POST | `/admin/draws` | Create draw |
| PUT | `/admin/draws/:id` | Update draw |
| POST | `/admin/series` | Create series |
| PUT | `/admin/payments/:id/approve` | Approve payment |
| PUT | `/admin/payments/:id/reject` | Reject payment |
| POST | `/admin/results` | Upload result |
| DELETE | `/admin/results/:id` | Delete result |
| POST | `/admin/winners` | Declare winner |
| DELETE | `/admin/winners/:id` | Remove winner |
| GET | `/admin/users` | List all users |
| PATCH | `/admin/users/:id/status` | Suspend/activate user |
| PUT | `/admin/settings` | Update system settings |
| GET | `/admin/dashboard/stats` | Dashboard statistics |

### 4.3 DTO Pattern Examples

```typescript
// Request DTO
interface CreateBookingRequest {
  drawId: string;
  seriesId: string;
  ticketNumbers: string[];
}

// Response DTO
interface BookingResponse {
  id: string;
  userId: string;
  status: 'PENDING' | 'CONFIRMED' | 'CANCELLED';
  paymentStatus: 'PENDING' | 'PAID' | 'FAILED';
  totalAmount: number;
  tickets: TicketResponse[];
  reservedUntil: string; // ISO timestamp
  createdAt: string;
}
```

### 4.4 Security Architecture

- **Google OAuth 2.0**: Authorization code flow
- **JWT Access Token**: 15-min expiry, stored in memory/httpOnly cookie
- **Refresh Token**: 7-day expiry, stored in httpOnly cookie
- **Role-Based Authorization**: CUSTOMER, ADMIN, SUPER_ADMIN
- **Spring Security filter chain**: JWT validation → role extraction → endpoint authorization
- **CORS**: Whitelist frontend domain only
- **Rate Limiting**: API gateway level (100 req/min per user)

### 4.5 Booking Flow (Sequence)

```
Customer → POST /api/v1/bookings { drawId, seriesId, ticketNumbers[] }
  ↓
Backend:
  1. Acquire Redis distributed lock (SET NX PX 30000)
  2. BEGIN TRANSACTION
  3. SELECT tickets FOR UPDATE SKIP LOCKED WHERE id IN (?) AND status='AVAILABLE'
  4. If 0 rows → ROLLBACK → 409 Conflict
  5. UPDATE tickets SET status='RESERVED', reserved_by=userId, reserved_until=NOW()+10min
  6. INSERT order + INSERT order_items
  7. COMMIT
  8. Release Redis lock
  9. Return 201 { bookingId, reservedUntil }
  ↓
Customer sees: Payment page with 10-min countdown
  ↓
Customer → POST /api/v1/payments/submit { bookingId, screenshot, transactionRef }
  ↓
Backend: Upload screenshot to Cloudinary → INSERT payment → UPDATE order.payment_status='PENDING'
  ↓
Admin Dashboard → Reviews screenshot → PUT /admin/payments/:id/approve
  ↓
Backend: UPDATE payment.status='APPROVED' → UPDATE order.status='CONFIRMED' → UPDATE tickets.status='SOLD'
```

### 4.6 Payment Flow (Frontend State Machine)

```
BOOKING_CREATED → PAYMENT_SUBMITTED → PENDING_ADMIN_APPROVAL → CONFIRMED
                                    ↘ REJECTED → CANCELLED (tickets released)
```

---

## 5. DATABASE REVIEW

### 5.1 Schema (11 Tables) — Aligned with HLD

All tables use:
- **UUID** primary keys (`gen_random_uuid()`)
- **timestamptz** for all datetime fields
- **NOT NULL** constraints where appropriate
- **Audit fields**: `created_at`, `updated_at`

### 5.2 Key Design Decisions

| Decision | Recommendation |
|----------|---------------|
| **Primary Keys** | UUID (gen_random_uuid) — no sequential IDs to prevent enumeration |
| **Foreign Keys** | All entity relationships enforced via FK constraints |
| **Optimistic Locking** | `version` column on `tickets` table (JPA @Version) |
| **Soft Delete** | Only on `tickets` (`deleted_at`) — hard delete elsewhere |
| **Indexes** | Compound indexes on (draw_id, status) for tickets; (user_id, created_at) for orders |
| **Reservation TTL** | `reserved_until` column + Quartz scheduler (1-min cleanup job) |
| **Enum types** | PostgreSQL enums for role, status, category, payment_method |

### 5.3 Critical Indexes (from HLD)

```sql
CREATE INDEX ON tickets (draw_id, status);
CREATE INDEX ON tickets (reserved_until) WHERE status='RESERVED';
CREATE INDEX ON orders (user_id, created_at DESC);
CREATE INDEX ON payments (order_id, status);
CREATE INDEX ON lottery_draws (draw_date, status);
```

---

## 6. IMPLEMENTATION ROADMAP

### Milestone 1: Frontend Foundation Refactoring
**Goal**: Restructure codebase, add routing, create service layer  
**Complexity**: HIGH  
**Dependencies**: None  
**Files Affected**: All files (restructure)

Tasks:
- [ ] Install dependencies: react-router-dom, @tanstack/react-query, axios, react-hook-form, @hookform/resolvers, zod
- [ ] Create new folder structure
- [ ] Define TypeScript interfaces matching HLD schema (`types/`)
- [ ] Build Axios service layer with mock implementations (`services/`, `mocks/`)
- [ ] Set up React Router with all routes
- [ ] Create AuthContext and ToastContext
- [ ] Refactor App.tsx from 688 lines → ~30 lines (router shell only)
- [ ] Remove 5 unused components
- [ ] Extract reusable UI components (LotteryCard, PriceSummary, etc.)

### Milestone 2: Authentication UI
**Goal**: Google Login page ready for backend integration  
**Complexity**: MEDIUM  
**Dependencies**: Milestone 1  
**Files Affected**: LoginPage, AuthContext, auth.service, Navbar

Tasks:
- [ ] Build Google OAuth button UI (matches current design)
- [ ] Create AuthContext with token management
- [ ] Create ProtectedRoute wrapper
- [ ] Create AdminRoute wrapper (role check)
- [ ] Mock auth flow (click → set user → navigate)
- [ ] Update Navbar with auth-aware rendering
- [ ] Add Profile page (new)

### Milestone 3: Admin Dashboard
**Goal**: Refactor admin from single 1171-line file to modular pages  
**Complexity**: HIGH  
**Dependencies**: Milestone 1  
**Files Affected**: AdminLayout, all admin pages

Tasks:
- [ ] Keep AdminLayout design (purple theme)
- [ ] Extract DashboardPage with TanStack Query
- [ ] Add React Hook Form + Zod to all admin forms
- [ ] Add loading skeletons for all admin data tables
- [ ] Add proper modals for create/edit operations
- [ ] Responsive admin tables with horizontal scroll

### Milestone 4: Lottery & Draw Management
**Goal**: Separate lottery from draws per HLD entity model  
**Complexity**: MEDIUM  
**Dependencies**: Milestone 3  
**Files Affected**: LotteryManagementPage, DrawManagementPage (new)

Tasks:
- [ ] Create DrawManagementPage (CRUD for draws under a lottery)
- [ ] Lottery → has many Draws relationship in UI
- [ ] Admin can create draws with date, close time, status
- [ ] Admin can view draws per lottery

### Milestone 5: Series & Ticket Management
**Goal**: Series as separate entity, ticket inventory  
**Complexity**: MEDIUM  
**Dependencies**: Milestone 4  
**Files Affected**: SeriesManagementPage (new), TicketManagementPage

Tasks:
- [ ] Create SeriesManagementPage (create series per draw)
- [ ] Define series: name, start_no, end_no
- [ ] Ticket inventory: show counts per series (available/reserved/sold)
- [ ] Admin lock/unlock tickets

### Milestone 6: Customer Booking Engine
**Goal**: Refactored booking with reservation timer  
**Complexity**: HIGH  
**Dependencies**: Milestones 1, 2, 4, 5  
**Files Affected**: BookingPage, CartPage

Tasks:
- [ ] Booking flow: Select Lottery → Select Draw → Select Series → Pick Tickets
- [ ] Ticket grid from API (mock returns available tickets)
- [ ] Quick Pick functionality
- [ ] Reservation timer (10-min countdown after booking created)
- [ ] Cart with promo code (keep current design)
- [ ] Booking timeline component (4 steps)
- [ ] Keep responsive order summary sidebar

### Milestone 7: Payment Module
**Goal**: Full payment flow matching HLD  
**Complexity**: HIGH  
**Dependencies**: Milestone 6  
**Files Affected**: PaymentPage, BookingSuccessPage

Tasks:
- [ ] Payment settings from API (QR code URL, UPI ID, business name)
- [ ] QR code display with dynamic amount
- [ ] Copy UPI button
- [ ] Open UPI App button (`upi://` deep link)
- [ ] Screenshot upload via ImageUpload component (mock Cloudinary)
- [ ] Optional UPI transaction reference field
- [ ] Booking summary sidebar
- [ ] Submit → PENDING_ADMIN_APPROVAL status
- [ ] Booking timeline: Created ✅ → Payment Submitted ✅ → Awaiting Approval ⏳ → Confirmed
- [ ] Success page with receipt download

### Milestone 8: Results & Winners
**Goal**: Polish existing views, connect to service layer  
**Complexity**: LOW  
**Dependencies**: Milestone 1  
**Files Affected**: ResultsPage, WinnersPage

Tasks:
- [ ] Connect ResultsView to result.service (TanStack Query)
- [ ] Connect WinnersView to winner.service
- [ ] Add loading skeletons
- [ ] Add empty states
- [ ] Keep current design (zoom, download, search)

### Milestone 9: My Tickets & Profile
**Goal**: Customer dashboard improvements  
**Complexity**: MEDIUM  
**Dependencies**: Milestones 1, 2  
**Files Affected**: MyTicketsPage, ProfilePage (new)

Tasks:
- [ ] Connect to booking.service
- [ ] Booking detail view with timeline
- [ ] Profile page with user info, Google account, order history summary
- [ ] 3-month filter (keep current logic)

### Milestone 10: Production Polish
**Goal**: Error handling, accessibility, performance, final QA  
**Complexity**: MEDIUM  
**Dependencies**: All previous milestones  
**Files Affected**: Multiple

Tasks:
- [ ] Error boundaries on all route-level pages
- [ ] Loading skeletons on every data-loading view
- [ ] Empty states for all lists
- [ ] Toast notifications for all actions
- [ ] ARIA labels on all interactive elements
- [ ] Keyboard navigation support
- [ ] Focus management on modals
- [ ] Meta tags (title, description per page)
- [ ] Favicon and PWA manifest
- [ ] Bundle size analysis and optimization
- [ ] Lighthouse audit (target: 90+ scores)
- [ ] Cross-browser testing

---

## 7. RISKS & RECOMMENDATIONS

### 7.1 Performance Risks

| Risk | Mitigation |
|------|-----------|
| Large admin bundle | Code split admin routes with React.lazy |
| Ticket grid with 1000+ items | Virtual scrolling (react-window) if needed |
| Unsplash image loading | Add loading="lazy" and placeholder blur |
| Re-renders on deep state changes | React.memo + useMemo for expensive computations |

### 7.2 Security Risks

| Risk | Mitigation |
|------|-----------|
| JWT stored in localStorage | Move to httpOnly cookie when backend ready |
| Admin routes accessible to all | ProtectedRoute + AdminRoute guards (frontend) + Backend RBAC |
| UPI ID hardcoded in components | Always fetch from settings API |
| File upload without validation | Client-side: type + size check; Server-side: virus scan (future) |

### 7.3 UI/UX Issues to Fix

| Issue | Fix |
|-------|-----|
| No URL routing (can't share links) | React Router |
| Back button doesn't work | React Router |
| No loading states (jarring data pop) | Skeleton components |
| Admin form validation is minimal | React Hook Form + Zod |
| Ticket grid scrolls to top on selection | Prevent scroll reset |
| No confirmation dialogs for destructive actions | Modal confirmation |

### 7.4 Maintainability Concerns

| Concern | Solution |
|---------|---------|
| God component (App.tsx) | Break into route-level pages |
| Prop drilling (3 levels) | React Context for shared state |
| Duplicated UI patterns | Extract reusable components |
| Inline styles mixed with Tailwind | Consistent Tailwind-only approach |
| No TypeScript strict mode | Enable `strict: true` in tsconfig |

### 7.5 Future Scaling Considerations

| Consideration | Recommendation |
|--------------|---------------|
| 50K+ users | Backend handles concurrency; frontend is stateless |
| Real-time ticket availability | WebSocket or SSE for live updates |
| Push notifications | Service Worker + FCM integration |
| Multi-language expansion | i18n library (i18next) if more than 2 languages |
| Analytics | Google Analytics 4 or Mixpanel |
| SEO (if needed) | Consider Next.js migration or SSR for public pages |

---

## SUMMARY

The existing codebase has a **solid visual foundation** but needs significant architectural refactoring to become production-ready. The key changes are:

1. **Break the God component** — App.tsx → Router + Context + Pages
2. **Add proper routing** — React Router for URL-based navigation
3. **Create API service layer** — Axios abstraction with mock implementations
4. **Align data models** — Match HLD's 11-table schema exactly
5. **Add form validation** — React Hook Form + Zod
6. **Add server state management** — TanStack Query
7. **Build missing features** — Lottery detail page, profile page, booking timeline, reservation timer, payment improvements
8. **Polish** — Skeletons, empty states, error boundaries, accessibility

**Estimated total effort**: 10 milestones, each self-contained and testable.

**Recommended implementation order**: Milestones 1 → 2 → 8 → 3 → 4 → 5 → 6 → 7 → 9 → 10

> ⚠️ **IMPORTANT**: No UI redesign. The existing branding, color palette, and premium look will be preserved throughout. Every refactored component will maintain visual parity with the current design.

---

*Awaiting your review and approval before proceeding with implementation.*
