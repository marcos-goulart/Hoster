<div align="center">

# 🏨 Hoster — Frontend Web Application

[![Português](https://img.shields.io/badge/Language-Portugu%C3%AAs-2ea44f?style=for-the-badge&logo=brazil)](./README.md)
[![English](https://img.shields.io/badge/Language-English-0969da?style=for-the-badge&logo=united-states)](./README.en.md)

<br />

[![Production](https://img.shields.io/badge/Production-Cloudflare%20Pages-F38020?style=flat-square&logo=cloudflarepages&logoColor=white)](https://hoster-7tv.pages.dev/)
[![React](https://img.shields.io/badge/React-19.2.0-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9.3-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-7.3.1-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vite.dev)
[![Styled Components](https://img.shields.io/badge/Styled%20Components-6.3.9-DB7093?style=flat-square&logo=styledcomponents&logoColor=white)](https://styled-components.com)
[![React Router](https://img.shields.io/badge/React%20Router-7.13.0-CA4245?style=flat-square&logo=reactrouter&logoColor=white)](https://reactrouter.com)
[![Firebase](https://img.shields.io/badge/Firebase-12.19.0%20Auth-FFCA28?style=flat-square&logo=firebase&logoColor=black)](https://firebase.google.com)
[![Vitest](https://img.shields.io/badge/Tests-Vitest%20%2B%20RTL-6E9F18?style=flat-square&logo=vitest&logoColor=white)](https://vitest.dev)

<p align="center">
  <strong>Modern, responsive SPA web application engineered for discovering, searching, booking, and managing hospitality stays on the Hoster platform.</strong>
</p>

<p align="center">
  🌐 <a href="https://hoster-7tv.pages.dev/"><strong>Open Live Production App</strong></a> &nbsp;|&nbsp;
  ⚙️ <a href="https://github.com/marcos-goulart/hoster-api"><strong>Backend Repository (hoster-api)</strong></a>
</p>

---

</div>

## 📌 Overview

**Hoster Frontend** (`hotel-react-vite`) is the client-side web application powering the **Hoster** hospitality platform, built with a focus on performance, immersive UI/UX, and transactional reliability.

Deployed to production on **Cloudflare Pages** ([`https://hoster-7tv.pages.dev/`](https://hoster-7tv.pages.dev/)) with SPA routing fallback configured via `public/_redirects`, the app communicates with the decoupled [**`hoster-api`**](https://github.com/marcos-goulart/hoster-api) REST service (hosted on Render via `VITE_API_URL`) and manages user identity through **Firebase Authentication**.

Core application pillars:
- **Real-Time Search & Availability**: destination autocomplete, interactive dual calendar, flexible date search, and dynamic filters synced with the backend.
- **Hybrid & Secure Authentication**: Google OAuth and Email/Password flows with mandatory email verification and automatic Bearer JWT injection on protected requests.
- **End-to-End Booking Lifecycle**: real-time room pricing simulation, pre-booking creation, PIX/Credit Card checkout, "My Trips" management, cancellation rules, and digital voucher rendering.
- **Notification Center & Resilient UX**: interactive Navbar bell for individual and global notifications, fluid GSAP/ScrollTrigger + Lenis motion, and network error toast deduplication.

---

## 🏛️ Frontend Architecture & Data Flow

The codebase follows a modular **UI Components + Custom Hooks + HTTP Service Layer** architecture, ensuring strict separation between rendering, stateful side-effects, and API communication.

```mermaid
flowchart TD
    User["👤 User / Browser\n(Cloudflare Pages + public/_redirects SPA)"] --> Router["🧭 React Router DOM v7\n(Public & ProtectedRoute)"]

    subgraph UI_Layer ["Presentation & UX Layer"]
        Pages["📄 Pages\n(Main, SearchResult, Reservation, PaymentPage, MyBookings, Favorites, Profile)"]
        Components["🧩 Components + Styled Components\n(NavBar, NotificationBell, SearchForm, BookingDetailsModal)"]
        Motion["✨ GSAP + ScrollTrigger + Lenis\n(Animations & Smooth Scroll)"]
        Toast["🔔 Sonner Toaster\n(Feedback & Deduplication)"]
    end

    Router --> Pages --> Components
    Pages --> Motion
    Components --> Toast

    subgraph State_Layer ["State, Context & Validation Layer"]
        AuthCtx["🔐 AuthContext\n(Firebase Google / Email Auth)"]
        Hooks["🪝 Custom Hooks\n(useNotifications, useHotelSearch, useReservation, usePaymentForm)"]
        Forms["📝 React Hook Form + Zod\n(Schema Validation)"]
    end

    Pages --> AuthCtx
    Pages --> Hooks
    Components --> Forms

    subgraph Integration_Layer ["Integration & Services Layer"]
        ApiClient["🌐 Axios Client (api.ts)\n• Request Interceptor: Bearer Firebase JWT\n• Response Interceptor: HTTP Errors + 4s Cooldown"]
        FirebaseSDK["🔥 Firebase Web SDK\n(Session & ID Token)"]
    end

    AuthCtx <--> FirebaseSDK
    Hooks --> ApiClient
    ApiClient -->|"HTTPS / JSON"| Backend["⚙️ Hoster API (Render)\nhoster-api"]
```

---

## 🚀 Implemented Features

### 1. Property Showcase, Advanced Search & Dynamic Filters
- **Showcase & Carousels (`MainPage`, `Highlights`, `Promotions`, `Differentials`)**: featured stays and promotional deals, plus dedicated category listings (`/hoteis/:category`).
- **Search Form (`SearchForm` + `useSearchForm`)**:
  - Smart destination autocomplete via `/api/searchSuggestions`.
  - **Dual Calendar (`CalendarPicker`)**: check-in/check-out date range selection with flexibility controls (`Exact dates`, `± 1 day`, `± 2 days`, `± 3 days`, `± 7 days`) and a **Flexible Dates** tab (stay duration, weekend toggle, and multi-month selection).
  - Interactive guest & room selector (`TravelersPicker`).
- **Results & Filtering (`SearchResultPage` + `FilterComponent`)**: price range and amenity filtering (Wi-Fi, Pool, Breakfast, Parking, etc.) backed by real-time availability from the API.

### 2. Hotel Details, Pricing Simulation & Pre-Booking
- **Accommodation Page (`ReservationPage` + `useReservation`)**:
  - Interactive photo gallery with **Lightbox** modal (`HotelGallery` + `ImageLightboxModal`).
  - Room selection (`RoomSelector`) with live nightly rate, service fee, and total price calculation.
  - Location map (`LocationMap`), amenities (`AmenitiesList`), verified reviews (`HotelReviews`), guest Q&A (`HotelQASection`), and favorite toggling (`useFavorites`).
  - Primary guest form (`CheckoutStickyCard` + `useCheckoutForm`) with CPF and phone input masks to submit a `PENDING_PAYMENT` pre-booking.

### 3. Hybrid Authentication & Route Protection
- **Firebase Auth (`AuthContext` + `AuthModal`)**:
  - **Google OAuth** (`signInWithPopup`).
  - **Email & Password** (`LoginForm` / `RegisterForm`) validated with **React Hook Form + Zod** (`src/schemas/authSchemas.ts`), enforcing email verification (`sendEmailVerification`) before granting access to private routes.
- **Route Guards (`ProtectedRoute`)**:
  - Preserves booking context on `/pre-reserva/:hotelId` and `/pagamento/:bookingId` (`keepOnPage={true}`), opening the authentication modal in-place without losing form state.
  - Redirects unauthenticated access on `/perfil`, `/minhas-viagens`, and `/favoritos`.

### 4. Checkout, "My Trips" & Digital Voucher
- **Checkout (`PaymentPage` + `usePaymentForm`)**:
  - **Real Data Reconstruction via `:bookingId`**: fetches authoritative booking data from `GET /api/bookings/:id` (zero mock fallbacks), rendering a loading skeleton while fetching and redirecting already-paid or cancelled bookings to `/minhas-viagens`.
  - **Smart Reminder on Checkout Abandonment**: dispatches `POST /api/bookings/:id/payment-reminder` only if the user leaves without completing payment — both on SPA unmount (updating the bell immediately) and on tab/browser close (`pagehide` using `fetch(..., { keepalive: true })`), preventing duplicates.
  - **PIX (`PixPaymentSection`)**: QR Code rendering, copy-paste key, and live expiration timer.
  - **Credit Card (`CreditCardForm`)**: validated card form supporting installments up to 12x.
  - Payment confirmation (`PATCH /api/bookings/:id/confirm`) with success modal (`PaymentSuccessModal`).
- **My Trips (`MyBookingsPage`)**:
  - Status filtering (`All`, `Confirmed`, `Pending`, `Completed`, `Cancelled`) via desktop tabs and a responsive mobile dropdown.
  - **Payment Expiration (2-Hour TTL)**: live countdown on `PENDING_PAYMENT` bookings with a direct payment shortcut.
  - **Cancellation Policy (24h)**: minimum notice check with confirmation modal (`PATCH /api/bookings/:id/cancel`).
  - **Digital Voucher (`BookingDetailsModal`)**: complete booking summary, Lenis-compatible background scroll lock, reading progress bar, and voucher printing.

### 5. Navbar Notification Center
- **Interactive Bell (`NotificationBell` + `useNotifications`)**:
  - Toggles visually between hollow outline (`FaRegBell`) when closed and solid filled (`FaBell`) when open, displaying an unread badge (`9+` cap) and full unwrapped descriptions without ellipsis truncation.
  - Supports individual and global (broadcast) notifications with automatic revalidation on window focus, route changes, and internal events (`hoster:notifications-refresh`), plus **optimistic updates** with rollback.
  - Individual and batch read/delete actions, event-specific icons, PT-BR relative timestamps (`formatRelativeTime`), and direct navigation via `actionUrl`.

### 6. Visual Experience, Initial Preloader & HTTP Resilience
- **Zero-Blank Initial Preloader (`index.html` + `App.tsx`)**: pure HTML/CSS `#initial-loader` rendered at millisecond 0 (`#f9f8f6` backdrop, isolated styles immune to `GlobalStyle` overrides), fading out smoothly once initial Firebase session verification completes — eliminating blank screens and duplicate loaders.
- **Styling & Motion**: centralized theme in **Styled Components**, scroll-triggered animations via **GSAP + ScrollTrigger** (`useHomeAnimations`), smooth scrolling with **Lenis** (`useSmoothScroll`), custom scrollbar, and `PageLoadingOverlay` for explicit internal navigation.
- **Network Resilience (`src/services/api.ts`)**: Axios interceptors inject the Firebase ID Token automatically and deduplicate connection errors (`ERR_NETWORK` / `ECONNABORTED` / `!error.response`) using a fixed Sonner toast ID (`server-connection-error`) and a `4000ms` cooldown window to prevent toast flooding.

---

## 🛠️ Tech Stack & Engineering Decisions

| Category | Technology (Version) | Role & Architectural Decision |
| :--- | :--- | :--- |
| **Core & Build** | React `^19.2.0`, TypeScript `~5.9.3`, Vite `^7.3.1` | Strict type safety (`tsc -b`), fast HMR, and optimized static SPA bundling. |
| **Routing & Hosting** | React Router DOM `^7.13.0`, Cloudflare Pages (`public/_redirects`) | Public/protected routes; `/* /index.html 200` ensures direct route refreshes work seamlessly on edge hosting. |
| **Styling** | Styled Components `^6.3.9`, `styled-normalize` `^8.1.1` | Scoped CSS-in-JS powered by `ThemeProvider` and centralized tokens in `src/styles/theme.ts`. |
| **Auth & HTTP** | Firebase `^12.19.0`, Axios `^1.20.0` | Firebase Web SDK manages sessions; Axios interceptors attach `Bearer <token>` and centralize error handling. |
| **Forms** | React Hook Form `^7.87.0`, Zod `^4.6.2`, `@hookform/resolvers` | Schema-driven validation for login, registration, and checkout with minimal re-renders. |
| **Motion & UI** | GSAP `^3.15.0`, `@gsap/react`, Lenis `^1.3.26`, Sonner `^2.0.8`, React Icons `^5.5.0` | Smooth scrolling, `gsap.context()`-scoped animations, and deduplicated toast feedback. |
| **Testing & Quality** | Vitest `^4.1.11`, Testing Library (`@testing-library/react` `^16.3.2`), ESLint `^9.39.1`, Prettier `^3.9.6` | Unit/component testing in `jsdom` paired with strict `typecheck` and `lint --max-warnings 0`. |

---

## 🧪 Quality & Automated Testing

The unit and component test suite is configured in [`vite.config.ts`](vite.config.ts) (`environment: 'jsdom'`, `setupFiles: './src/test/setup.ts'`) using **Vitest** and **React Testing Library**.

```bash
# Run TypeScript type checking
npm run typecheck

# Run ESLint (zero warnings allowed)
npm run lint

# Run tests in watch mode
npm run test

# Run full test suite once (CI / pre-PR)
npm run test:run
```

### Test Suite Coverage (12 files / 69 tests)
- **Navigation & Menus**: `NavBar`, `NotificationBell` (badge, popover, mark-as-read, delete, outline/filled icon toggle), and `UserDropdownMenu`.
- **Search & Filters**: `SearchForm` (inputs, submission, URL query params), `FilterComponent`, and `SearchResult` (combined filters and price range).
- **Critical Journeys**: `Login`, `HotelCard`, `Reservation` (skeleton, price recalculation, favorites, lightbox, pre-booking), `PaymentPage` (real `:bookingId` reconstruction, paid-booking redirect, unmount & `keepalive` `pagehide` reminder), and `MyBookings` (filters, 2h TTL, voucher modal with scroll lock, cancellation).
- **HTTP Layer**: `src/services/api.test.ts` (token injection, connection error deduplication, and cooldown).

> **CI/CD Note:** Automated GitHub Actions test pipelines run in the backend repository ([`hoster-api`](https://github.com/marcos-goulart/hoster-api)), while the frontend provides static production builds and Cloudflare Pages local preview (`npm run preview:pages`).

---

## 📁 Folder Structure

Clean tree of Git-tracked directories and files in this repository:

```text
hotel-react-vite/
├── public/
│   ├── _redirects              # Cloudflare Pages SPA fallback rule (/* /index.html 200)
│   └── favicon.ico
├── src/
│   ├── components/             # Reusable UI components (NavBar, Banner, BookingDetailsModal, etc.)
│   ├── constants/              # Domain constants and service mappings
│   ├── context/                # Global providers (AuthContext, PageLoadingProvider)
│   ├── hooks/                  # Custom hooks (useAuth, useNotifications, useReservation, etc.)
│   ├── img/                    # Image assets (banners, hotels, rooms, utilities)
│   ├── interfaces/             # TypeScript interfaces (Hotel, Reservation, Review, FilterState, etc.)
│   ├── mocks/                  # Local fallback records
│   ├── pages/                  # Routed pages (Main, SearchResult, Reservation, PaymentPage, MyBookings, etc.)
│   ├── schemas/                # Zod validation schemas (authSchemas.ts)
│   ├── services/               # Axios client (api.ts), Firebase (firebase.ts), and REST services
│   ├── styles/                 # Global theme, styled.d.ts, and GlobalStyle
│   ├── test/                   # Global Vitest + @testing-library/jest-dom setup
│   ├── types/                  # Shared types (notification.ts)
│   ├── utils/                  # Pure helper functions (dates, masks, checkout, payment, URLs)
│   ├── App.tsx                 # Root composition (Router, Providers, Toaster, GlobalStyle)
│   ├── main.tsx                # React bootstrap
│   └── routes.tsx              # Public and protected route definitions
├── .editorconfig
├── .env.example                # Environment variables template
├── .prettierignore
├── .prettierrc.json
├── db.json                     # Optional mock dataset for json-server
├── eslint.config.js
├── index.html
├── package.json
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts              # Vite & Vitest configuration
```

---

## ⚙️ Running Locally & Environment Variables

### Prerequisites
- **Node.js** `v20.x` LTS or higher and **npm**
- Running instance of [**`hoster-api`**](https://github.com/marcos-goulart/hoster-api) (locally at `http://localhost:3001/api` or via your Render deployment URL)
- Configured **Firebase Authentication** project (Google OAuth and Email/Password providers enabled)

### 1. Clone the Repository & Install Dependencies
```bash
git clone https://github.com/marcos-goulart/Hoster.git
cd Hoster
npm install
```

### 2. Configure Environment Variables (`.env.local`)
Create `.env.local` in the project root from `.env.example`:

```bash
cp .env.example .env.local
```

Set your Firebase keys (`.env.example`) and the API URL read by Axios (`src/services/api.ts`):

```ini
# Hoster API base URL (default dev fallback: http://localhost:3001/api)
VITE_API_URL=http://localhost:3001/api

# Firebase Authentication config (from .env.example)
VITE_FIREBASE_API_KEY=your_api_key_here
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

### 3. Run the Application

```bash
# Development server (http://localhost:5173)
npm run dev

# Production build (TypeScript + Vite)
npm run build

# Preview production build locally
npm run preview

# Simulate Cloudflare Pages deployment locally
npm run preview:pages
```

---

## 📜 License & Authorship

Conceived and developed by:

**Marcos Vinicius de Souza Goulart**  
*Full Stack Developer & Software Engineer*
