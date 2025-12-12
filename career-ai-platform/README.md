# Career AI Platform

A Full Stack MERN Application driven by AI to help users optimize their carrier, featuring Resume Parsing with AI, ATS Scoring, Course Recommendations, and Mock Interviews.

## Features
- **Authentication**: Secure JWT Login/Register
- **Resume Parsing**: Upload PDF, extract text, and get structured data using Grok AI.
- **ATS Scoring**: Get an ATS score and detailed feedback on your resume.
- **Career Growth**: AI-based course recommendations.
- **Mock Interview**: Practice technical interviews with an AI bot.

## Tech Stack
- **Backend**: Node.js, Express, MongoDB, Mongoose, Groq SDK, Multer, PDF-Parse.
- **Frontend**: React, Vite, TailwindCSS, Axios, Framer Motion.

## Setup Instructions

### 1. Backend Setup
1. Navigate to `backend` folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create `.env` file (already created) and ensure MongoDB is running.
   ```
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/career-ai-db
   JWT_SECRET=...
   GROQ_API_KEY=...
   ```
4. Start Server:
   ```bash
   npm run dev
   ```

### 2. Frontend Setup
1. Navigate to `frontend` folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start Vite Server:
   ```bash
   npm run dev
   ```

## Usage
1. Register a new account.
2. Upload a Resume (PDF) to get analyzed.
3. Check your ATS Score.
4. Go to "Course Recommendations" to get learning paths.
5. Use "Mock Interview" to practice.
