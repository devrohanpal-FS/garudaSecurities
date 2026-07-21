# GarudaSecurities 🛡️

Enterprise CCTV, Access Control & Automation Solutions Platform. Built with React (Vite, TailwindCSS, Framer Motion) and Node.js (Express, MongoDB).

---

## 📁 Repository Structure

```
GarudaSecurities/
├── client/     # Frontend (React 18 + Vite + TailwindCSS)
└── server/     # Backend API (Node.js + Express + MongoDB)
```

---

## 🚀 Quick Start Guide

### Prerequisites
- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher
- **MongoDB**: Local MongoDB instance or MongoDB Atlas URI

---

### Step 1: Clone the Repository (if starting fresh)

```bash
git clone https://github.com/rohanpaldeveloper-Reactjs/garudaSecurities.git
cd garudaSecurities
```

---

### Step 2: Set Up Backend (`server`)

1. Navigate to the `server` directory:
   ```bash
   cd server
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create environment file:
   ```bash
   cp .env.example .env
   ```
   *(Optionally update `MONGODB_URI` or `PORT` in `.env`)*

4. Start backend server:
   - **Development mode** (auto-reloads on changes):
     ```bash
     npm run dev
     ```
   - **Production mode**:
     ```bash
     npm start
     ```
   *The server runs at `http://localhost:5001` (or `PORT` specified in `.env`).*

---

### Step 3: Set Up Frontend (`client`)

1. Open a new terminal tab/window and navigate to the `client` directory:
   ```bash
   cd client
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start development server:
   ```bash
   npm run dev
   ```
   *The Vite frontend will launch at `http://localhost:5173/` (or next available port).*

---

## 🛠️ Tech Stack

### Frontend (`client/`)
- **React 18** with **Vite**
- **TailwindCSS** for styling & glassmorphism components
- **Framer Motion** for micro-animations
- **Lucide React** for icons
- **Axios** for API requests

### Backend (`server/`)
- **Node.js** & **Express**
- **MongoDB** with **Mongoose**
- **JWT** (JSON Web Tokens) & **bcryptjs**
- **Nodemailer** for automated email alerts
- **Helmet** & **Express Rate Limit** for security

---

## 📜 Available Scripts

### Client (`/client`)
- `npm run dev` - Launch Vite development server
- `npm run build` - Build production bundle to `dist/`
- `npm run preview` - Preview production build locally

### Server (`/server`)
- `npm run dev` - Run backend with Nodemailer auto-restart (`nodemon`)
- `npm start` - Run backend with `node server.js`
