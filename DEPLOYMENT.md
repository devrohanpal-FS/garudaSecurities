# 🚀 Production Deployment Guide for GarudaSecurities

This guide provides step-by-step instructions for deploying the **GarudaSecurities** full-stack application (Frontend + Backend + MongoDB) using recommended 100% free production hosting providers (**Vercel** + **Render** + **MongoDB Atlas**).

---

## 🏗️ Recommended Tech Architecture

| Layer | Provider | Free Tier Benefits |
|---|---|---|
| **Database** | MongoDB Atlas | 512MB Free Cloud M0 Database |
| **Backend API** | Render.com | Free Node.js Web Service |
| **Frontend UI** | Vercel | Global CDN, Free SSL, Instant CI/CD |

---

## 📌 Step 1: Set Up MongoDB Atlas (Cloud Database)

1. Visit [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) and sign up/log in.
2. Click **Create a Deployment** and select the **Free M0 Shared Cluster**.
3. Create a **Database User**:
   - Set a Username (e.g., `garuda_admin`)
   - Set a strong Password (save this password safely).
4. Configure **Network Access**:
   - Go to **Network Access** → **Add IP Address**.
   - Click **Allow Access from Anywhere** (`0.0.0.0/0`) so Render backend can connect.
5. Get your Connection String:
   - Click **Database** → **Connect** → **Drivers**.
   - Copy the URI string:
     ```env
     mongodb+srv://garuda_admin:<password>@cluster0.mongodb.net/garudasecurities?retryWrites=true&w=majority
     ```

---

## ⚙️ Step 2: Deploy Backend API on Render.com

1. Visit [Render.com](https://render.com) and sign in with GitHub.
2. Click **New +** → **Web Service**.
3. Connect your repository: `rohanpaldeveloper-Reactjs/garudaSecurities`.
4. Configure the service settings:
   - **Name**: `garudasecurities-backend`
   - **Root Directory**: `server`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
5. Add **Environment Variables**:
   | Key | Value |
   |---|---|
   | `NODE_ENV` | `production` |
   | `PORT` | `5001` |
   | `MONGODB_URI` | *Your MongoDB Atlas connection string from Step 1* |
   | `JWT_SECRET` | *A random long secret key* |
   | `CLIENT_URL` | `https://garuda-securities.vercel.app` *(update after Step 3)* |

6. Click **Create Web Service**. Once built, copy your backend URL:
   `https://garudasecurities-backend.onrender.com`

---

## 🎨 Step 3: Deploy Frontend UI on Vercel

1. Visit [Vercel.com](https://vercel.com) and sign in with GitHub.
2. Click **Add New...** → **Project**.
3. Import your repository: `rohanpaldeveloper-Reactjs/garudaSecurities`.
4. Configure Project Settings:
   - **Framework Preset**: `Vite`
   - **Root Directory**: Click Edit → select `client`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. Environment Variables:
   | Key | Value |
   |---|---|
   | `VITE_API_URL` | `https://garudasecurities-backend.onrender.com/api` |

6. Click **Deploy**. Vercel will build and assign you a live production URL!

---

## 🔒 Step 4: Final Connection Check & CORS Update

1. Go back to Render Dashboard → `garudasecurities-backend` → **Environment**.
2. Set `CLIENT_URL` to your exact live Vercel URL (e.g. `https://garudasecurities.vercel.app`).
3. Save changes — Render will automatically restart the server.

🎉 **Congratulations! Your GarudaSecurities enterprise portal is live!**
