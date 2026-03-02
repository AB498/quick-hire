# 🚀 QuickHire - Professional Job Board Application

QuickHire is a modern, full-stack job board application built with **Next.js 14**, **Node.js/Express**, and **MongoDB**. It features a premium design based on Figma specifications, real-time search with live suggestions, and a robust admin dashboard.

## Key Features

### Search & Discovery
- **Live Search Suggestions**: Instant suggestions for job titles and locations as you type.
- **Persistent URL Filtering**: All search queries, locations, and categories are synced with the URL, allowing perfect link sharing.
- **Smart Location Picker**: Integrated with the `country-state-city` database for accurate global location selection.
- **Category Filtering**: Quickly browse jobs by industry (Design, Technology, etc.).

### Application Flow
- **Detailed Job Pages**: Full responsive description views with responsibilities and requirements.
- **Seamless Applying**: Integrated application form with validation for Email, Name, and URLs.
- **Atomic Submissions**: Success/Error states handled gracefully with professional modals.

### Admin Portal (`/admin/login`)
- **Dashboard Overview**: At-a-glance stats for total jobs, applications, and recent activity.
- **Job Management**: Complete flow to post new jobs (with Location Picker) and delete existing ones.
- **Applicant Tracking**: View a complete list of applicants, their resumes, and cover notes.
- **JWT Authentication**: Secure login for administrative tasks.

---

## Tech Stack

**Frontend:**
- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React & Custom SVG
- **State/Data**: Axios, React Hooks

**Backend:**
- **Environment**: Node.js & Express
- **Database**: MongoDB (Mongoose)
- **Auth**: JSON Web Tokens (JWT)
- **Validation**: Custom validation logic for professional security

---

## Run Locally

### 1. Prerequisites
- Node.js (v18+)
- MongoDB (Running locally or a MongoDB Atlas URI)

### 2. Environment Setup
Create a `.env` in the root (for Frontend):
```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

Create a `.env` in the `api` folder:
```env
PORT=3001
MONGO_URI=mongodb://localhost:27017/quick-hire
JWT_SECRET=your_super_secret_key
```

### 3. Installation
```powershell
# Install Frontend Dependencies
npm install

# Install Backend Dependencies
cd api
npm install
```

### 4. Database Seeding
We've provided a script to prepopulate the database with professional job listings and an admin user.
```powershell
# From the project root
node api/seed/index.js
```
**Admin Credentials (Default):**
- **Email**: `admin@gmail.com`
- **Password**: `password123`

### 5. Start the Application
Run both concurrently:
```powershell
# Terminal 1: Frontend
npm run dev

# Terminal 2: Backend
cd api
node index.js
```

---

## Project Structure
```text
├── api/                # Express Backend
│   ├── _src/           # Controller, Routes, Middleware, Models
│   ├── seed/           # Unified Seeder Script
│   └── index.js        # Entry Point
├── src/                # Next.js Frontend
│   ├── app/            # App Router Pages (Jobs, Admin, etc.)
│   ├── components/     # Reusable UI & Section Components
│   ├── lib/            # Utilities
│   └── styles/         # Global CSS
└── public/             # Static Assets & Icons
```

---
