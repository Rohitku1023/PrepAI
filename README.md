<div align="center">

# 🎯 PrepAI

**AI-Powered Interview Strategy, Skill-Gap Analyzer & Tailored Resume Generator**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-prep--ai--teal.vercel.app-FF2E63?style=for-the-badge&logo=vercel&logoColor=white)](https://prep-ai-teal.vercel.app/)
[![Backend API](https://img.shields.io/badge/Backend-Render-46E3B7?style=for-the-badge&logo=render&logoColor=black)](https://prepai-otmq.onrender.com)
[![React](https://img.shields.io/badge/React-Vite-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-Express-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Gemini AI](https://img.shields.io/badge/Google-Gemini%20AI-4285F4?style=for-the-badge&logo=google&logoColor=white)](https://ai.google.dev/)

[Live Application](https://prep-ai-teal.vercel.app/) · [Report Bug](https://github.com/Rohitku1023/PrepAI/issues) · [Request Feature](https://github.com/Rohitku1023/PrepAI/issues)

</div>

---

## 📖 Overview

**PrepAI** is a full-stack MERN application built to streamline technical interview preparation. By analyzing a candidate's existing resume (PDF), self-assessment notes, and a target job description, PrepAI uses **Google Gemini AI** with structured JSON-schema outputs to generate a personalized preparation report and an ATS-friendly tailored resume PDF.

---

## ✨ Key Features

- **📊 Role Match Score & Skill-Gap Analysis:** Evaluates resume alignment against the target job description with severity-ranked skill gaps (`High`, `Medium`, `Low`).
- **💻 Curated Technical & Behavioral Questions:** Generates role-specific technical and behavioral questions complete with interviewer intent and structured sample answers.
- **🗓️ Day-by-Day Preparation Roadmap:** Produces an actionable multi-day study plan focused on closing identified skill gaps.
- **📄 One-Click Tailored Resume PDF:** Dynamically generates and renders a clean, customized HTML-to-PDF resume via **Puppeteer** tailored to the target role.
- **🔐 Secure Cross-Origin Authentication:** JWT-based authentication stored in `httpOnly`, `Secure`, `SameSite=None` cookies with protected client routes.

---

## 🛠️ Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React, Vite, React Router, Axios, SCSS |
| **Backend** | Node.js, Express 5, Multer, `pdf-parse`, Puppeteer |
| **AI & Validation** | `@google/genai` (Gemini Flash), Zod, `zod-to-json-schema` |
| **Database & Auth** | MongoDB Atlas, Mongoose, JSON Web Tokens (`jsonwebtoken`), `bcryptjs` |
| **Deployment** | Vercel (Frontend), Render (Backend) |

---

## 📂 Project Structure

```text
PrepAI/
├── Client/                     # React + Vite frontend
│   ├── src/
│   │   ├── features/
│   │   │   ├── auth/           # Login, Register, AuthContext & API services
│   │   │   └── interview/      # Report dashboard, roadmap, PDF download & API services
│   │   ├── style/              # Global SCSS styles
│   │   ├── App.jsx
│   │   └── app.routes.jsx
│   └── vercel.json             # SPA client-side routing rewrites
│
└── Server/                     # Node.js + Express backend
    ├── src/
    │   ├── config/             # MongoDB connection
    │   ├── controllers/        # Auth & Interview route handlers
    │   ├── middlewares/        # JWT auth verification & Multer file upload
    │   ├── models/             # User & InterviewReport Mongoose schemas
    │   ├── routes/             # REST API endpoints
    │   └── services/           # Gemini AI structured output & Puppeteer PDF generation
    ├── .puppeteerrc.cjs        # Local Puppeteer cache config for Linux deployment
    └── server.js
```

---

## 🚀 Getting Started Locally

### Prerequisites

- **Node.js** (v18 or higher)
- **MongoDB** URI (Local or MongoDB Atlas)
- **Google Gemini API Key** from [Google AI Studio](https://aistudio.google.com/)

### 1. Clone the Repository

```bash
git clone https://github.com/Rohitku1023/PrepAI.git
cd PrepAI
```

### 2. Backend Setup (`Server`)

```bash
cd Server
npm install
```

Create a `.env` file inside `Server/`:

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_super_secret_jwt_key
GEMINI_API_KEY=your_google_gemini_api_key
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

Start the backend server:

```bash
npm run dev
```

### 3. Frontend Setup (`Client`)

Open a new terminal window:

```bash
cd Client
npm install
```

Create a `.env.local` file inside `Client/`:

```env
VITE_API_URL=http://localhost:3000
```

Start the Vite development server:

```bash
npm run dev
```

Open **`http://localhost:5173`** in your browser.

---

## 🔌 API Endpoints

### Authentication (`/api/auth`)
| Method | Endpoint | Description | Auth |
| :--- | :--- | :--- | :---: |
| `POST` | `/api/auth/register` | Register a new user and issue JWT cookie | ❌ |
| `POST` | `/api/auth/login` | Authenticate user and issue JWT cookie | ❌ |
| `GET` | `/api/auth/logout` | Clear authentication cookie | ❌ |
| `GET` | `/api/auth/get-me` | Fetch currently logged-in user profile | ✅ |

### Interview & Resume (`/api/interview`)
| Method | Endpoint | Description | Auth |
| :--- | :--- | :--- | :---: |
| `POST` | `/api/interview` | Upload resume PDF + job description to generate report | ✅ |
| `GET` | `/api/interview` | Get all interview reports for the current user | ✅ |
| `GET` | `/api/interview/report/:interviewId` | Get full details of a specific interview report | ✅ |
| `POST` | `/api/interview/resume/pdf/:interviewReportId` | Generate and download a tailored resume PDF | ✅ |

---

## ⚠️ Note on Live Demo Cold Starts

The backend is hosted on Render's free tier, which spins down after 15 minutes of inactivity. The initial login or registration request may take **~45–50 seconds** while the server wakes up, after which all subsequent requests respond immediately.

---

## 👨‍💻 Author

**Rohit Kumar**  
- GitHub: [@Rohitku1023](https://github.com/Rohitku1023)
- Live App: [prep-ai-teal.vercel.app](https://prep-ai-teal.vercel.app/)
