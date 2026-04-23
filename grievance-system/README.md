# 🎓 Student Grievance Management System
## MERN Stack — AI308B MSE-2 Exam Project

---

## 📁 Project Folder Structure

```
grievance-system/
│
├── backend/                        ← Node.js + Express + MongoDB
│   ├── models/
│   │   ├── Student.js              ← User schema with bcrypt hashing
│   │   └── Grievance.js            ← Grievance schema
│   ├── routes/
│   │   ├── auth.js                 ← POST /api/register, /api/login
│   │   └── grievances.js           ← Full CRUD + search APIs
│   ├── middleware/
│   │   └── authMiddleware.js       ← JWT protect middleware
│   ├── .env                        ← Environment variables
│   ├── .env.example                ← Template (safe to commit)
│   ├── .gitignore
│   ├── server.js                   ← Main entry point
│   └── package.json
│
└── frontend/                       ← React.js + Vite
    ├── src/
    │   ├── components/
    │   │   ├── Login.jsx           ← Login form
    │   │   ├── Login.css (Auth.css)
    │   │   ├── Register.jsx        ← Registration form
    │   │   └── Dashboard.jsx       ← Main dashboard
    │   ├── context/
    │   │   └── AuthContext.jsx     ← Global auth state (Context API)
    │   ├── App.jsx                 ← Routes (React Router)
    │   ├── main.jsx                ← React entry
    │   └── index.css               ← Global styles
    ├── index.html
    ├── vite.config.js
    ├── .env
    ├── .gitignore
    └── package.json
```

---

## ⚙️ Prerequisites

Make sure you have installed:
- Node.js v18+ → https://nodejs.org
- MongoDB Community Server → https://mongodb.com/try/download/community
  - OR use MongoDB Atlas (free cloud database)
- Git → https://git-scm.com

---

## 🚀 Setup Instructions (Local Machine)

### Step 1 — Backend Setup

```bash
# Navigate to backend folder
cd grievance-system/backend

# Install dependencies
npm install

# Edit the .env file with your settings:
# MONGO_URI=mongodb://localhost:27017/grievanceDB
# JWT_SECRET=any_long_random_string
# PORT=5000

# Start backend server
npm run dev   # uses nodemon (auto-restarts on file changes)
# OR
npm start     # runs once

# You should see:
# ✅ MongoDB connected successfully
# 🚀 Server running on http://localhost:5000
```

### Step 2 — Frontend Setup

```bash
# Navigate to frontend folder (new terminal)
cd grievance-system/frontend

# Install dependencies
npm install

# Edit .env file:
# VITE_API_URL=http://localhost:5000/api

# Start React development server
npm run dev

# Open in browser: http://localhost:3000
```

---

## 🔐 .env Configuration

### Backend `.env`
```
MONGO_URI=mongodb://localhost:27017/grievanceDB
JWT_SECRET=mySuperSecretJWTKey_2025
PORT=5000
```

### Frontend `.env`
```
VITE_API_URL=http://localhost:5000/api
```

---

## 📡 API Reference & Postman Testing Guide

### Base URL: `http://localhost:5000/api`

---

### 1. POST /api/register — Register Student

**Method:** POST  
**URL:** `http://localhost:5000/api/register`  
**Body (JSON):**
```json
{
  "name": "Rahul Sharma",
  "email": "rahul@college.edu",
  "password": "password123"
}
```
**Success Response (201):**
```json
{
  "_id": "65a1b2c3d4e5f6789012345",
  "name": "Rahul Sharma",
  "email": "rahul@college.edu",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "message": "Registration successful!"
}
```
**Error (409 Duplicate):**
```json
{ "message": "Email already registered. Please login." }
```

---

### 2. POST /api/login — Login

**Method:** POST  
**URL:** `http://localhost:5000/api/login`  
**Body (JSON):**
```json
{
  "email": "rahul@college.edu",
  "password": "password123"
}
```
**Success Response (200):**
```json
{
  "_id": "65a1b2c3d4e5f6789012345",
  "name": "Rahul Sharma",
  "email": "rahul@college.edu",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "message": "Login successful!"
}
```
**Error (401):**
```json
{ "message": "Invalid email or password" }
```

> ⚠️ **COPY THE TOKEN** from login response — you need it for all grievance APIs!

---

### 3. POST /api/grievances — Submit Grievance

**Method:** POST  
**URL:** `http://localhost:5000/api/grievances`  
**Headers:**
```
Authorization: Bearer <your_jwt_token>
Content-Type: application/json
```
**Body (JSON):**
```json
{
  "title": "Library books not available",
  "description": "Many required textbooks are missing from the library shelf.",
  "category": "Academic",
  "status": "Pending"
}
```
**Success (201):**
```json
{
  "grievance": {
    "_id": "65a1b2c3d4e5f6789012346",
    "title": "Library books not available",
    "description": "Many required textbooks are missing from the library shelf.",
    "category": "Academic",
    "status": "Pending",
    "date": "2025-04-23T10:30:00.000Z",
    "user": "65a1b2c3d4e5f6789012345"
  },
  "message": "Grievance submitted successfully!"
}
```

---

### 4. GET /api/grievances — Get All Grievances

**Method:** GET  
**URL:** `http://localhost:5000/api/grievances`  
**Headers:**
```
Authorization: Bearer <your_jwt_token>
```
**Success (200):** Array of grievance objects

---

### 5. GET /api/grievances/:id — Get Single Grievance

**Method:** GET  
**URL:** `http://localhost:5000/api/grievances/65a1b2c3d4e5f6789012346`  
**Headers:**
```
Authorization: Bearer <your_jwt_token>
```

---

### 6. PUT /api/grievances/:id — Update Grievance

**Method:** PUT  
**URL:** `http://localhost:5000/api/grievances/65a1b2c3d4e5f6789012346`  
**Headers:**
```
Authorization: Bearer <your_jwt_token>
Content-Type: application/json
```
**Body (JSON):**
```json
{
  "status": "Resolved",
  "title": "Updated title here"
}
```

---

### 7. DELETE /api/grievances/:id — Delete Grievance

**Method:** DELETE  
**URL:** `http://localhost:5000/api/grievances/65a1b2c3d4e5f6789012346`  
**Headers:**
```
Authorization: Bearer <your_jwt_token>
```
**Success (200):**
```json
{ "message": "Grievance deleted successfully!" }
```

---

### 8. GET /api/grievances/search?title=xyz — Search

**Method:** GET  
**URL:** `http://localhost:5000/api/grievances/search?title=library`  
**Headers:**
```
Authorization: Bearer <your_jwt_token>
```
**Success (200):** Array of matching grievances

---

## 📸 Screenshots Checklist (For Exam Submission)

Capture these screenshots for your PDF:

### Backend Screenshots
- [ ] Terminal showing server running + MongoDB connected
- [ ] Postman: POST /api/register → success response
- [ ] Postman: POST /api/register with duplicate email → 409 error
- [ ] Postman: POST /api/login → success with token
- [ ] Postman: POST /api/login with wrong password → 401 error
- [ ] Postman: POST /api/grievances (with Bearer token) → created
- [ ] Postman: GET /api/grievances → list of grievances
- [ ] Postman: GET /api/grievances/:id → single grievance
- [ ] Postman: PUT /api/grievances/:id → updated
- [ ] Postman: DELETE /api/grievances/:id → deleted
- [ ] Postman: GET /api/grievances/search?title=xyz → search results
- [ ] Postman: GET /api/grievances WITHOUT token → 401 unauthorized

### MongoDB Screenshots
- [ ] MongoDB Compass (or Atlas): `grievanceDB` database
- [ ] `students` collection showing a document (password should be hashed)
- [ ] `grievances` collection showing documents with user reference

### Frontend Screenshots
- [ ] Register page (blank form)
- [ ] Register page after filling form
- [ ] Login page
- [ ] Dashboard showing stats (Total, Pending, Resolved)
- [ ] Submit New Grievance form open
- [ ] Dashboard with list of grievances (cards)
- [ ] Edit grievance form pre-filled
- [ ] After successful update
- [ ] After successful delete (card disappears)
- [ ] Search feature with results

### Deployment Screenshots
- [ ] GitHub repository with both folders pushed
- [ ] Render backend service → deployed successfully
- [ ] Render frontend service → deployed successfully
- [ ] Live URL working in browser

---

## 🌐 Deployment Guide (GitHub + Render)

### Step 1: Push to GitHub

```bash
# In grievance-system root folder
cd grievance-system

# Initialize git
git init

# Create .gitignore in root
echo "node_modules/" >> .gitignore

# Add all files
git add .

# Commit
git commit -m "Initial commit: Student Grievance Management System"

# Create repo on GitHub (github.com → New Repository → grievance-system)
git remote add origin https://github.com/YOUR_USERNAME/grievance-system.git
git branch -M main
git push -u origin main
```

### Step 2: Deploy Backend on Render

1. Go to https://render.com → Sign Up/Login
2. Click **New +** → **Web Service**
3. Connect your GitHub repo
4. Configure:
   - **Name:** `grievance-backend`
   - **Root Directory:** `backend`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
5. Add **Environment Variables**:
   - `MONGO_URI` = your MongoDB Atlas connection string
   - `JWT_SECRET` = your secret key
   - `PORT` = 5000
6. Click **Deploy**
7. Copy the URL: `https://grievance-backend.onrender.com`

### Step 3: Deploy Frontend on Render

1. Click **New +** → **Static Site**
2. Connect same GitHub repo
3. Configure:
   - **Name:** `grievance-frontend`
   - **Root Directory:** `frontend`
   - **Build Command:** `npm install && npm run build`
   - **Publish Directory:** `dist`
4. Add **Environment Variable**:
   - `VITE_API_URL` = `https://grievance-backend.onrender.com/api`
5. Click **Deploy**

### Step 4: Update Frontend API URL

Before deploying, update `frontend/.env`:
```
VITE_API_URL=https://grievance-backend.onrender.com/api
```
Then rebuild and redeploy.

---

## 🔧 Troubleshooting

| Problem | Solution |
|---------|----------|
| MongoDB connection failed | Make sure MongoDB service is running. Check MONGO_URI |
| JWT error | Check that JWT_SECRET is same in .env |
| CORS error | Ensure `cors()` middleware is in server.js |
| 401 Unauthorized | Include `Authorization: Bearer <token>` header |
| Cannot find module | Run `npm install` in the correct folder |
| React not starting | Check that VITE_API_URL is correct in frontend/.env |

---

## 👨‍💻 Technologies Used

| Layer | Technology |
|-------|-----------|
| Frontend | React.js 18, React Router v6, Axios, Context API |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose ODM |
| Auth | JWT (jsonwebtoken), bcryptjs |
| Build Tool | Vite |
| Deployment | Render, GitHub |
