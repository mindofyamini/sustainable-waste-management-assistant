# 🌍 EcoSmart - Sustainable Waste Management Assistant

> An intelligent, AI-powered platform designed to revolutionize waste management through Generative AI classification, interactive mapping, and real-time environmental analytics.

---

## 🚀 Project Overview

EcoSmart uses advanced Large Language Models (LLMs) and computer vision techniques to instantly classify waste items and provide accurate, localized disposal and recycling instructions. Built with a modern, glassmorphism UI, it bridges the gap between everyday disposal habits and global sustainability goals.

## ✨ Features

- **🧠 AI Waste Classification:** Leverage Groq's blazing-fast `llama-3.3-70b-versatile` API to identify items and receive actionable recycling steps.
- **🗺️ Interactive Facilities Map:** Explore local recycling centers, composting sites, and e-waste drop-offs on an interactive OpenStreetMap powered by Leaflet.js.
- **📊 Real-time Analytics Dashboard:** Track your ecological footprint with beautifully rendered Chart.js graphs displaying total scans, recycling rates, and waste composition.
- **☁️ Cloud Database Integration:** Seamlessly synchronize user history and global metrics using Firebase Firestore.
- **✨ Premium UI/UX:** A state-of-the-art "Glassmorphism" design system offering smooth animations, skeletal loaders, and a responsive layout without relying on heavy UI frameworks.

---

## 📂 Folder Structure

The project is structured into two main applications: a Vite-powered React frontend and a robust Flask backend.

\`\`\`text
sustainable-waste-management/
├── backend/
│   ├── app/
│   │   ├── config/        # Environment configurations
│   │   ├── models/        # Data validation schemas
│   │   ├── routes/        # REST API endpoints (Scan, History, Analytics, Maps)
│   │   ├── services/      # Core logic (Groq AI Service, Firebase DB Service)
│   │   └── utils/         # Error handlers and formatting
│   ├── run.py             # Flask entry point
│   └── requirements.txt   # Python dependencies
│
└── frontend/
    ├── src/
    │   ├── components/    # Reusable UI (ScannerForm, Charts, Map, Skeleton)
    │   ├── pages/         # Application Views (Dashboard, Scanner, Analytics)
    │   ├── styles/        # CSS Modules and global tokens
    │   ├── App.jsx        # React Router configuration
    │   └── main.jsx       # React DOM execution
    ├── index.html
    ├── package.json       # Node dependencies
    └── vite.config.js     # Build settings
\`\`\`

---

## 🛠️ Installation Steps

### Prerequisites
- Node.js (v18+)
- Python (v3.9+)
- A Firebase Project (with Firestore enabled)
- A Groq API Account

### 1. Backend Setup
\`\`\`bash
cd backend

# (Optional but recommended) Create a virtual environment
python -m venv venv
source venv/bin/activate  # On Windows use: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Start the Flask development server
flask run
\`\`\`

### 2. Frontend Setup
\`\`\`bash
cd frontend

# Install dependencies
npm install

# Start the Vite development server
npm run dev
\`\`\`

---

## 🔐 Environment Variables

Before running the application, you must configure the backend environment. Create a `.env` file in the `backend/` directory:

\`\`\`env
# backend/.env
FLASK_ENV=development
FLASK_APP=run.py
SECRET_KEY=your_secure_secret_key

# API Keys & Credentials
GROQ_API_KEY=your_groq_api_key_here
FIREBASE_CREDENTIALS_PATH=path/to/your/firebase-adminsdk.json
# Alternatively, pass the JSON as a string
# FIREBASE_CREDENTIALS_JSON={"type": "service_account", ...}
\`\`\`

---

## 📡 API Documentation

The Flask backend exposes the following REST API endpoints under `/api`:

| Method | Endpoint | Description | Payload Example |
|---|---|---|---|
| **POST** | `/api/scan` | Analyzes a waste item via Groq LLM | \`{"item": "plastic water bottle"}\` |
| **GET** | `/api/history` | Retrieves a user's scan history | \`?user_id=123\` |
| **POST** | `/api/history` | Saves a new scan record to Firestore | \`{"user_id": "...", "scan_result": {...}}\` |
| **GET** | `/api/analytics`| Aggregates global recycling metrics | None |
| **GET** | `/api/collection-centers` | Retrieves map markers for recycling facilities | None |

---

## 🌐 Deployment Guide

### Deploying the Frontend (Vercel / Netlify)
1. Push the `frontend/` directory to a GitHub repository.
2. Connect the repository to Vercel or Netlify.
3. Set the build command to `npm run build` and the output directory to `dist/`.
4. Add any frontend environment variables (e.g., your backend's production URL).

### Deploying the Backend (Render / Heroku)
1. Push the `backend/` directory to a GitHub repository.
2. Create a Web Service on Render or Heroku.
3. Set the build command to `pip install -r requirements.txt`.
4. Set the start command to `gunicorn run:app` (ensure you add `gunicorn` to your requirements).
5. Securely inject your `GROQ_API_KEY` and Firebase credentials into the hosting provider's environment variables dashboard.

---

## 📸 Screenshots

*(Replace these placeholder paths with actual application screenshots after deployment)*

- **Dashboard:** `![Dashboard View](/assets/screenshots/dashboard.png)`
- **AI Scanner:** `![Scanner Tool](/assets/screenshots/scanner.png)`
- **Collection Centers Map:** `![Map View](/assets/screenshots/map.png)`

---

## 🔮 Future Improvements

- **Computer Vision Integration:** Upgrade the scanner to automatically detect waste types via image upload using a fine-tuned vision model.
- **Gamification:** Introduce a point system, leaderboards, and badges to encourage consistent recycling habits among communities.
- **Real-time Facility Status:** Connect with local municipality APIs to display real-time hours and capacity status for recycling centers.
- **PWA Support:** Convert the frontend into a Progressive Web App for seamless offline use and mobile installation.

---

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.
