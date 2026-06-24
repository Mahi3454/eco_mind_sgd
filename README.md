# 🌱 EcoMind AI — Carbon Footprint Tracker

> AI-powered climate action platform aligned with UN SDG 13. Track, understand, and reduce your carbon footprint.

![EcoMind](https://img.shields.io/badge/UN_SDG-13_Climate_Action-22c55e?style=flat-square)
![Stack](https://img.shields.io/badge/Stack-React_+_Node.js_+_MongoDB-blue?style=flat-square)

---

## ✨ Features

- 🌍 **Animated hero** with floating Earth, clouds, and particles
- 🧮 **Carbon Calculator** — transport, home, diet, shopping
- 🤖 **AI Climate Coach** — powered by GPT-4o-mini (HuggingFace fallback)
- 📊 **Live Dashboard** — Recharts pie charts, trend lines, scenario bars
- 🎯 **Sustainability Score** (0–100) with animated ring
- 🏆 **Badges & Achievements** with XP system
- 🔮 **Scenario Simulator** — EV, solar, plant-based, no-flights
- 🌙 **Dark / Light mode** with persistence
- 🔐 **JWT Authentication** with MongoDB profiles
- 📱 **Fully responsive**, mobile-first design

---

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- MongoDB (local or [MongoDB Atlas](https://www.mongodb.com/atlas))
- OpenAI API key (optional — fallback responses work without it)

### 1. Clone & Install

```bash
git clone <your-repo-url>
cd ecomind

# Install all dependencies
npm run install:all
```

### 2. Configure Environment

```bash
cp .env.example server/.env
```

Edit `server/.env`:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ecomind
JWT_SECRET=your_super_secret_key_here_make_it_long
OPENAI_API_KEY=sk-your-openai-key-here      # optional
HUGGINGFACE_API_KEY=hf_your-hf-key-here    # optional fallback
NODE_ENV=development
```

### 3. Run Development Server

```bash
npm run dev
```

This starts:
- **Frontend** at `http://localhost:5173`
- **Backend** at `http://localhost:5000`

---

## 📁 Project Structure

```
ecomind/
├── client/                     # React + Vite frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── layout/         # Navbar
│   │   │   ├── ui/             # AnimatedEarth, ScoreRing, StatCard
│   │   │   ├── charts/         # Pie, Line, Bar charts (Recharts)
│   │   │   ├── calculator/     # Multi-step calculator form
│   │   │   ├── chat/           # AI chat interface
│   │   │   └── achievements/   # Badges grid
│   │   ├── pages/
│   │   │   ├── Landing.jsx     # Hero + features + CTA
│   │   │   ├── Auth.jsx        # Sign in / Register
│   │   │   ├── Dashboard.jsx   # Main dashboard
│   │   │   ├── Calculator.jsx  # Carbon calculator + results
│   │   │   ├── Coach.jsx       # AI chat page
│   │   │   ├── Progress.jsx    # Trend + scenario charts
│   │   │   ├── Achievements.jsx
│   │   │   └── Profile.jsx
│   │   ├── context/
│   │   │   ├── AuthContext.jsx
│   │   │   └── ThemeContext.jsx
│   │   ├── services/
│   │   │   ├── api.js          # Axios instance
│   │   │   └── aiService.js
│   │   └── utils/
│   │       ├── carbonCalc.js   # Emission calculations
│   │       └── achievements.js # Badge definitions
│   ├── tailwind.config.js
│   └── vite.config.js
│
├── server/                     # Express + MongoDB backend
│   ├── models/
│   │   ├── User.js
│   │   └── Footprint.js
│   ├── routes/
│   │   ├── auth.js             # Register, login, profile
│   │   ├── footprint.js        # Save + fetch footprints
│   │   ├── ai.js               # Chat, recommendations, scenarios
│   │   └── achievements.js
│   ├── middleware/
│   │   └── auth.js             # JWT middleware
│   └── index.js                # Express app + MongoDB connect
│
├── package.json                # Root scripts (concurrently)
└── README.md
```

---

## 🔑 API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | — | Create account |
| POST | `/api/auth/login` | — | Sign in |
| GET | `/api/auth/me` | ✅ | Current user |
| PUT | `/api/auth/profile` | ✅ | Update profile |
| POST | `/api/footprint` | ✅ | Save footprint |
| GET | `/api/footprint/latest` | ✅ | Get latest |
| GET | `/api/footprint/history` | ✅ | Get history |
| POST | `/api/ai/chat` | ✅ | AI coach chat |
| POST | `/api/ai/recommendations` | ✅ | Get recommendations |
| POST | `/api/ai/scenario` | ✅ | Scenario analysis |
| GET | `/api/achievements` | ✅ | Get badges |
| POST | `/api/achievements/earn` | ✅ | Earn badge |

---

## 🌐 Production Build

```bash
# Build frontend
npm run build

# Set NODE_ENV=production in server/.env
# Start server (serves built frontend)
cd server && npm start
```

---

## 🤖 AI Configuration

### Option 1: OpenAI (recommended)
Set `OPENAI_API_KEY` in your `.env`. Uses `gpt-4o-mini` for cost efficiency.

### Option 2: HuggingFace (free fallback)
Set `HUGGINGFACE_API_KEY`. Uses `Mistral-7B-Instruct`.

### Option 3: No API key
The app includes smart fallback responses covering common climate topics. The chat still works, just without dynamic AI responses.

---

## 🧮 Carbon Calculation Methodology

Emission factors based on:
- IPCC AR6 (2023) transport figures
- IEA global electricity emission factors
- Oxford University food sustainability data
- Global Consumer Expenditure data for shopping

Key benchmarks used:
- 🌍 Global average: ~7,000 kg CO₂/year/person
- 🎯 Paris 1.5°C target: ~2,000 kg CO₂/year/person
- 🏆 Low carbon: < 1,000 kg CO₂/year/person

---

## 📦 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite, Tailwind CSS |
| Animation | Framer Motion |
| Charts | Recharts |
| Routing | React Router v6 |
| Backend | Node.js, Express |
| Database | MongoDB + Mongoose |
| Auth | JWT + bcryptjs |
| AI | OpenAI GPT-4o-mini / HuggingFace |

---

## 🌱 Aligned with UN SDG 13

EcoMind AI directly supports **Sustainable Development Goal 13: Climate Action** by empowering individuals with data-driven insights to reduce their personal carbon footprint and contribute to the Paris Agreement's 1.5°C warming limit.

---

*Built with 💚 for a sustainable future*
