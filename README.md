<div align="center">

<br />

# SmartEdu Portal

### Modern School Management, Reimagined.

A fast, mobile-first school management ecosystem connecting **Administrators**, **Principals**, **Teachers**, and **Parents** through role-based dashboards, live Google Sheets sync, and Firebase Authentication.

<br />

[![React](https://img.shields.io/badge/React-18.2-16A34A?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![React Router](https://img.shields.io/badge/Router-v6-14532D?style=flat-square&logo=reactrouter&logoColor=white)](https://reactrouter.com/)
[![Firebase](https://img.shields.io/badge/Firebase-Auth_%26_Firestore-F59E0B?style=flat-square&logo=firebase&logoColor=white)](https://firebase.google.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-111827?style=flat-square&logo=framer&logoColor=white)](https://www.framer.com/motion/)
[![Responsive](https://img.shields.io/badge/Design-Mobile_First-22C55E?style=flat-square)](#key-capabilities)

<br />

[Explore Features](#key-capabilities) &nbsp;·&nbsp; [Role Portals](#role-based-portals) &nbsp;·&nbsp; [Quick Start](#quick-start) &nbsp;·&nbsp; [Roadmap](#roadmap)

</div>

---

## Key Capabilities

| Capability | What It Delivers |
|---|---|
| **Unified Role Portals** | Dedicated, protected experiences for Admin, Principal, Teacher, and Parent accounts powered by Firebase Auth and Firestore role checks. |
| **Live Data Sync** | Real-time CSV parsing from Google Sheets via `papaparse` for attendance percentages, semester marks, pass/fail badges, and class rosters. |
| **Complete Campus Website** | Public pages for Home, About Us, Student Awards, Gallery, Academic Calendar (PDF download), Contact Form, and Campus Directions. |
| **Mobile-First Experience** | Collapsible navigation, adaptive sidebars, touch-friendly controls (`44px+`), scrollable tables, and page-scoped CSS with zero style leaks. |
| **Resilient Architecture** | Graceful fallbacks for restricted sheets, accessible loading states, clean SVG illustrations, and full-navigation error/access-denied pages. |

---

## Role-Based Portals

| Portal | Route | Highlights |
|---|---|---|
| **Parent Portal** | `/Dashboard/Parent` | Student profile, attendance tracking, SA-1 & SA-2 results, teacher contact & downloadable reports |
| **Teacher Dashboard** | `/Dashboard/Teacher` | Live class count, weekly schedule grid, interactive calendar, student roster & register link |
| **Admin Console** | `/admin/*` | Account metrics, searchable user directory & real-time Firestore announcements |
| **Principal Overview** | `/principal/*` | School-wide attendance KPIs, top-performing class insights, staff directory & reports |

> Public pages are accessible at `/`, `/about`, `/student-awards`, `/gallery`, `/calendar`, `/contact`, `/address`, `/login`, and `/forget-password`.

---

## Tech Stack

- **UI & Routing:** React 18 · React Router v6 · Framer Motion · Modular scoped CSS
- **Auth & Database:** Firebase Authentication · Cloud Firestore
- **Data & Integrations:** Google Sheets CSV (`papaparse`) · Google Apps Script webhook
- **Tooling:** Create React App (`react-scripts` 5) · Node.js 18+

---

## Quick Start

```bash
# 1. Clone the repository
git clone https://github.com/rajesh0794/Smart_Edu.git
cd Smart_Edu

# 2. Install dependencies
npm install

# 3. Start the development server
npm start
```

Open **`http://localhost:3000`** in your browser.

```bash
# Create an optimized production build
npm run build
```

> **Windows PowerShell tip:** If `npm.ps1` is blocked by execution policy, use `npm.cmd install`, `npm.cmd start`, and `npm.cmd run build`.

---

## Security & Configuration

- Configure your Firebase web app credentials in `src/firebase/config.js` (or via `REACT_APP_*` keys in `.env.local`).
- Local secrets, environment files, `build/`, logs, and seed data files are excluded via `.gitignore`.
- Before production deployment, enforce role-based Firestore Security Rules and replace the hardcoded admin gatekeeper check in `LoginPage.jsx` with Firebase Auth claims.

---

## Roadmap

- In-app attendance marking and assignment uploads backed directly by Firestore
- AI-powered learning paths and automated early-warning attendance alerts
- Online fee payments and automated PDF report card generation
- Cloud-hosted campus photo gallery

---

<div align="center">

**SmartEdu** — *Empowering Schools Through Technology*

</div>
