<div align="center">
  <img src="./public/logo-kasirion.svg" width="96" height="96" alt="Kasirion Logo" />
  <h1>Kasirion</h1>
  <p><strong>Operational point-of-sale system and executive Balanced Scorecard analytics dashboard with real-time tracking across 12 KPIs.</strong></p>

  <p>
    <a href="https://nextjs.org"><img src="https://img.shields.io/badge/Next.js-16.4.6-000000?style=for-the-badge&logo=next.js&logoColor=white" alt="Next.js" /></a>
    <a href="https://www.typescriptlang.org"><img src="https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" /></a>
    <a href="https://tailwindcss.com"><img src="https://img.shields.io/badge/Tailwind_CSS-v4.0-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" /></a>
    <a href="https://motion.dev"><img src="https://img.shields.io/badge/Framer_Motion-14.14-0055FF?style=for-the-badge&logo=framer&logoColor=white" alt="Framer Motion" /></a>
    <a href="https://reactflow.dev"><img src="https://img.shields.io/badge/React_Flow-xyflow-FF0072?style=for-the-badge&logo=react&logoColor=white" alt="React Flow" /></a>
    <a href="https://firebase.google.com"><img src="https://img.shields.io/badge/Cloud_Firestore-13.4-FFCA28?style=for-the-badge&logo=firebase&logoColor=black" alt="Firebase" /></a>
  </p>
</div>

---

## Overview

**Kasirion** is an integrated retail management and executive analytics platform designed for modern F&B and retail businesses. It bridges the gap between daily front-line point-of-sale operations and top-level corporate strategy by implementing a complete **Balanced Scorecard (BSC)** framework with real-time mathematical KPI calculation across **4 perspectives** and **12 key indicators (K01–K12)**.

The system enforces strict operational integrity through **Blind Closing reconciliation (SOP K10)**, high-speed touchscreen checkout, digital QRIS and cash payments, interactive causality mapping via **React Flow**, and a built-in **Business Scenario Simulator** for sensitivity stress testing.

---

## Interface Preview

### Executive Dashboard (100% Optimal Scorecard)
![Executive Dashboard](./docs/screenshots/02-dashboard.png)

### Feature Gallery

| Manager Login Screen | Balanced Scorecard Strategy Map |
| :---: | :---: |
| ![Manager Login Screen](./docs/screenshots/01-login.png) | ![BSC Strategy Map](./docs/screenshots/03-strategy-map.png) |
| *Branded authentication with quick demo credentials* | *Interactive causality graph across 4 BSC perspectives* |

| 12 KPI Indicators Breakdown (K01–K12) | Point of Sale (POS) Terminal |
| :---: | :---: |
| ![12 KPI Breakdown](./docs/screenshots/04-kpi-indicators.png) | ![POS Terminal](./docs/screenshots/05-pos-terminal.png) |
| *Mathematical formulas, target standards, and status drawer* | *Fast checkout, live stopwatch, and instant KPI impact banner* |

| Blind Closing Reconciliation (SOP K10) | Business Scenario Simulator |
| :---: | :---: |
| ![Blind Closing Reconciliation](./docs/screenshots/06-blind-closing.png) | ![Business Scenario Simulator](./docs/screenshots/07-scenario-simulator.png) |
| *Audit-compliant cash drawer count with hidden system figures* | *Interactive operational stress test for downtime, stock, and staff* |

---

## Key Features

- **Executive Bento Dashboard:** Real-time strategic overview featuring 4-perspective achievement donut charts, daily revenue averages with 7-day trendlines, cashier speed vs. queue analytics, shift hero rosters, and live sync status.
- **4-Perspective Strategy Map (React Flow):** Fully interactive causal diagram mapping relationships from Learning & Growth &rarr; Internal Processes &rarr; Customer &rarr; Financial outcomes, powered by automated worst-child status aggregation.
- **12 Mathematical KPI Indicators (K01–K12):** Strict mathematical engine with real-time calculation, zero-division guards, multi-perspective filtering, and expandable formula specification drawers.
- **High-Velocity POS Terminal:** Touch-optimized catalog supporting QRIS digital payments and cash, dynamic cart management, live transaction stopwatch (K03 target &le; 45s), and immediate top-bar KPI impact feedback.
- **Real-Time Transaction Log & Audit Trail:** Searchable transaction history with payment status tracking, queue and service duration metrics, and direct Firestore synchronization.
- **Blind Closing Protocol (SOP K10):** Prevents cashier tampering by completely hiding system expected cash totals during end-of-shift cash drawer counts, calculating cash variance (K01) and closing duration (K05) objectively.
- **Business Scenario Simulator:** Sandbox environment allowing executives and evaluators to simulate network downtime incidents (K06), stock opname physical count variances (K11), staff onboarding/SUS changes (K07, K08, K12), or restore a 100% optimal benchmark state with one click.

---

## 12 KPI Indicators Summary (K01–K12)

The system continuously evaluates 12 strategic indicators across the 4 Balanced Scorecard perspectives:

| KPI Code | BSC Perspective | Indicator Name | Target Standard | Traffic Light Thresholds |
| :---: | :--- | :--- | :---: | :--- |
| **K01** | Financial | Cash Variance Rate (*Tingkat Selisih Kas*) | **0.00%** | Green: `0%` \| Yellow: `0.01%–0.50%` \| Red: `> 0.50%` |
| **K02** | Customer | Average Queue Wait Time (*Waktu Tunggu Antrean*) | **&le; 120s** | Green: `&le; 120s` \| Yellow: `121s–180s` \| Red: `> 180s` |
| **K03** | Internal Process | Median Cashier Transaction Duration (*Durasi Kasir*) | **&le; 45s** | Green: `&le; 45s` \| Yellow: `46s–60s` \| Red: `> 60s` |
| **K04** | Internal Process | Payment Success Rate (*Keberhasilan Pembayaran*) | **&ge; 98.0%** | Green: `&ge; 98%` \| Yellow: `95.0%–97.9%` \| Red: `< 95%` |
| **K05** | Internal Process | Shift Closing Duration (*Durasi Tutup Shift*) | **&le; 15 mins** | Green: `&le; 15m` \| Yellow: `16m–25m` \| Red: `> 25m` |
| **K06** | Internal Process | POS System Availability / Uptime (*Ketersediaan POS*) | **&ge; 99.0%** | Green: `&ge; 99%` \| Yellow: `97.0%–98.9%` \| Red: `< 97%` |
| **K07** | Learning & Growth | Cashier Simulation Pass Rate (*Kelulusan Sandbox*) | **&ge; 90.0%** | Green: `&ge; 90%` \| Yellow: `80.0%–89.9%` \| Red: `< 80%` |
| **K08** | Learning & Growth | Average Onboarding Duration (*Lama Adaptasi Kasir*) | **&le; 3 days** | Green: `&le; 3 days` \| Yellow: `4–5 days` \| Red: `> 5 days` |
| **K09** | Customer | Customer Satisfaction Score (*Skor CSAT*) | **&ge; 4.50 ★** | Green: `&ge; 4.5` \| Yellow: `3.8–4.4` \| Red: `< 3.8` |
| **K10** | Learning & Growth | Blind Closing SOP Compliance (*Kepatuhan SOP K10*) | **100.0%** | Green: `100%` \| Yellow: `90.0%–99.9%` \| Red: `< 90%` |
| **K11** | Internal Process | Inventory Stock Accuracy (*Akurasi Stok SKU*) | **&ge; 98.0%** | Green: `&ge; 98%` \| Yellow: `95.0%–97.9%` \| Red: `< 95%` |
| **K12** | Learning & Growth | Interface Usability Score (*Skor SUS Antarmuka*) | **&ge; 80.0** | Green: `&ge; 80` \| Yellow: `68.0–79.9` \| Red: `< 68` |

---

## Tech Stack & Project Structure

### Technology Stack
- **Framework:** [Next.js 16 (App Router)](https://nextjs.org/)
- **Language:** [TypeScript 5](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Animations:** [Framer Motion 14](https://motion.dev/)
- **Diagrams & Graphs:** [@xyflow/react (React Flow 13)](https://reactflow.dev/)
- **Data Visualizations:** [Recharts 3](https://recharts.org/)
- **Backend / Real-Time Database:** [Google Cloud Firestore (Firebase v13)](https://firebase.google.com/docs/firestore) + In-memory reactive mock fallback
- **Icons:** [Lucide React](https://lucide.dev/)
- **Notifications:** [Sonner](https://sonner.emilkowal.ski/)

### Project Directory Layout

```text
kasirion-bsc/
├── app/                        # Next.js App Router root
│   ├── globals.css             # Tailwind v4 theme, canvas colors, scrollbars
│   ├── layout.tsx              # Root HTML skeleton, font definition, metadata
│   └── page.tsx                # Central state hub, live subscriptions, tab routing
├── components/
│   ├── auth/                   # Manager login screen & credentials validation
│   ├── closing/                # Blind closing modal & physical cash audit
│   ├── dashboard/              # Bento grid rows, KPI cards, charts, and summaries
│   ├── layout/                 # Capsule floating sidebar, navbar, and topbar
│   ├── pos/                    # Touch POS terminal, item catalog, rating popup
│   ├── simulator/              # Business scenario simulator (downtime, stock, staff)
│   ├── strategy-map/           # React Flow nodes, edges, and causality canvas
│   └── ui/                     # Reusable inputs, branded SVGs, splash entrance
├── context/                    # Architecture, PRD, rules, and Firestore schemas
├── docs/
│   └── screenshots/            # Hi-res UI documentation screenshots (1440x900)
├── lib/
│   ├── demo-seeder.ts          # Realistic 7-day initial demo data generator
│   ├── firebase.ts             # Firebase app and Firestore client initialization
│   ├── firestore-service.ts    # Single subscription listener & CRUD methods
│   ├── kpi-calculator.ts       # Pure mathematical calculation engine for 12 KPIs
│   ├── mock-store.ts           # Zero-config reactive in-memory database fallback
│   └── utils.ts                # Currency formatting and CSS class mergers
├── public/
│   └── logo-kasirion.svg       # Official Kasirion brand identity vector
└── types/
    ├── bsc.ts                  # Balanced Scorecard, KPI, and product interfaces
    └── firestore.ts            # Cloud Firestore document collection schemas
```

---

## Local Setup & Demo Access

### Prerequisites
- [Node.js](https://nodejs.org/) (version 18.18 or newer recommended)
- `npm`, `pnpm`, or `yarn`

### 1. Clone the Repository
```bash
git clone https://github.com/panji-akbar/kasirion-bsc.git
cd kasirion-bsc
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Configuration (Optional)
The application includes an automatic reactive in-memory store that works **out-of-the-box** without any cloud credentials.

To connect to your own **Cloud Firestore** project, create a `.env.local` file in the root directory:
```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key_here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.firebasestorage.app
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

### 4. Run the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your web browser.

### 5. Demo Credentials
Log in as the business manager using the pre-configured credentials:
- **Email:** `pengelola@kasirion.id`
- **Password:** `kasirion2026`

*(Alternatively, click the **"Isi Kredensial Demo"** one-click shortcut button on the login screen).*

---

## License

Developed for academic research and strategic management case studies. All rights reserved &copy; 2026 Kasirion.
