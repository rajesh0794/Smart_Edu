<div align="center">

# 🎓 SmartEdu Portal

**A modern, mobile-responsive school management portal built with React, Firebase, and live Google Sheets sync.**

[![React](https://img.shields.io/badge/React-18.2-16A34A?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![React Router](https://img.shields.io/badge/React_Router-v6-14532D?style=for-the-badge&logo=reactrouter&logoColor=white)](https://reactrouter.com/)
[![Firebase](https://img.shields.io/badge/Firebase-Auth_%26_Firestore-F59E0B?style=for-the-badge&logo=firebase&logoColor=white)](https://firebase.google.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-111827?style=for-the-badge&logo=framer&logoColor=white)](https://www.framer.com/motion/)
[![Responsive](https://img.shields.io/badge/Design-Mobile_First-22C55E?style=for-the-badge)](#highlights)

</div>

---

## ✨ Highlights

- **Role-Based Portals** — Dedicated protected dashboards for **Admin**, **Principal**, **Teacher**, and **Parent** accounts powered by Firebase Authentication and Firestore role verification.
- **Live Student & Attendance Sync** — Parses published Google Sheets CSV feeds in real time with `papaparse` to display attendance percentages, Semester 1 & 2 marks, pass/fail badges, class rosters, and downloadable PDFs.
- **Complete Public School Website** — Polished pages including **Home**, **About Us**, **Student Awards**, **Gallery**, **Academic Calendar** (with PDF download), **Contact Form** (Google Apps Script integration), and **School Address** (embedded map).
- **Mobile-First & Responsive** — Collapsible mobile navigation bar, responsive dashboard sidebars, horizontally scrollable data tables, `44px+` touch targets, and scoped CSS with zero cross-page style collisions.
- **Resilient UI** — Inline SVG illustrations, accessible loading states, error/unauthorized pages with full navigation, and automatic fallback handling when private teacher sheets return `401`.

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18 (Create React App / `react-scripts` 5) |
| Routing | React Router DOM v6 with `ProtectedRoute` role guards |
| Auth & Database | Firebase Authentication & Cloud Firestore |
| Data Sync | Google Sheets CSV export + `papaparse` |
| Forms | Google Apps Script webhook (Contact page) |
| Animations | Framer Motion |
| Styling | Modular, page-scoped CSS with responsive breakpoints |

---

## 🗺️ Application Routes

| Route | Access | Description |
|---|---|---|
| `/` | Public | Landing page with hero, subjects, skills, principal message, achievements & CTA |
| `/about` | Public | School overview, campus highlights, how SmartEdu works & mission quotes |
| `/student-awards` | Public | Academic, talent, effort, attendance, sports & leadership awards |
| `/gallery` | Public | Campus gallery preview & upcoming album showcases |
| `/calendar` | Public | Academic terms, full 2025–26 monthly planner, holidays table & PDF download |
| `/contact` | Public | Embedded map, school info & inquiry form (supports email handoff from footer) |
| `/address` | Public | Campus location card with Google Maps directions |
| `/login` | Public | Multi-step login for Parents & Administration (Admin, Principal, Teacher) |
| `/forget-password` | Public | Password recovery guidance page |
| `/Dashboard/Parent` | `parent` | Student profile, attendance %, SA-1 & SA-2 results, teacher contact & downloads |
| `/Dashboard/Teacher` | `teacher` | Teacher profile, live student count, weekly schedule, interactive calendar & roster |
| `/admin/*` | `admin` | Overview metrics, user directory & Firestore announcements publisher |
| `/principal/*` | `principal` | School KPIs, staff directory & academic/attendance reports |
| `/unauthorized` | Public | Access-denied page with navigation |
| `*` | Public | 404 Not Found page |

---

## 📂 Project Structure

```text
smart-edu/
├── public/
│   ├── assets/                 # Campus images & downloadable PDFs
│   ├── favicon.svg
│   ├── index.html
│   └── manifest.json
├── src/
│   ├── components/
│   │   ├── auth/               # ProtectedRoute role guard
│   │   ├── common/             # LoadingSpinner, EmptyState
│   │   ├── layout/             # Navbar, Sidebar, Footer
│   │   └── ui/                 # Button, Card, StatTile, SectionHeading
│   ├── config/
│   │   └── sheets.js           # Google Sheets URLs & CSV normalizer
│   ├── context/
│   │   └── AuthContext.jsx     # Firebase auth state, role resolution & logout
│   ├── firebase/
│   │   ├── config.js           # Firebase client SDK initialization
│   │   └── parentuserr/        # Node seed scripts (keep credentials untracked)
│   ├── hooks/
│   │   └── useAuth.js
│   ├── pages/
│   │   ├── auth/               # LoginPage, ForgetPassword
│   │   ├── dashboards/         # Admin, Principal, Teacher, Parent
│   │   ├── error/              # NotFound, Unauthorized
│   │   └── marketing/          # Home, About, Awards, Gallery, Calendar, Contact, Address
│   ├── routes/
│   │   └── AppRouter.jsx
│   ├── styles/                 # globals.css, error.css, layout.css
│   └── utils/                  # roles.js, formatters.js, validation.js, firestoreHelpers.js
├── .gitignore
├── package.json
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+ and **npm**
- A **Firebase** project with Email/Password Auth and Cloud Firestore enabled

### 1. Clone & install

```bash
git clone https://github.com/IRajesh1209/smart-edu.git
cd smart-edu
npm install
```

> **Windows PowerShell note:** If script execution policy blocks `npm.ps1`, use `npm.cmd install`, `npm.cmd start`, and `npm.cmd run build` (or run regular `npm` commands in Command Prompt).

### 2. Configure Firebase

Update `src/firebase/config.js` with your Firebase project credentials (or configure via `.env.local` using `REACT_APP_*` keys).

### 3. Start the development server

```bash
npm start
```

The app opens at **`http://localhost:3000`**.

### 4. Production build

```bash
npm run build
```

On Windows PowerShell with strict warning checks:

```powershell
$env:CI='true'; npm.cmd run build
```

---

## 🔐 Security Best Practices

- **Keep secrets out of Git:** `.gitignore` ignores `.env*`, `serviceAccountKey*.json`, `admin.json`, `incharges.json`, `parents.json`, `students.csv`, `build/`, and `*.log`.
- **Rotate exposed keys:** If any Firebase service account key was previously pushed to a remote repository, rotate it in the Firebase Console.
- **Production hardening:** Replace the hardcoded administration gatekeeper check in `src/pages/auth/LoginPage.jsx` with Firebase Auth claims or Firestore-backed rules, and enforce strict Firestore Security Rules by role.

---

## 🗺️ Roadmap

- Move Firebase client config to `REACT_APP_*` environment variables and admin seed scripts outside `src/`.
- Direct in-app attendance marking and assignment uploads backed by Firestore.
- AI-powered learning recommendations and automated early-warning attendance alerts.
- Online fee payment gateway integration and downloadable report card generation.
- Full photo gallery powered by cloud storage.

---

## 📄 License

This project is intended for educational and institutional portal use. Update with your chosen license (e.g., MIT) before public distribution.

---

<div align="center">
  <sub>Built with care for <strong>SmartEdu</strong> — Empowering Schools Through Technology.</sub>
</div>
