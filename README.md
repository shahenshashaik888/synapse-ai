<div align="center">

# 🧠 SYNAPSE AI

### **AI Career Intelligence Operating System**

*Intelligent Resume Analysis • Semantic Job Matching • AI Interview Preparation • Career Analytics*

---

![GitHub stars](https://img.shields.io/github/stars/shahenshashaik888/synapse-ai?style=for-the-badge)
![GitHub forks](https://img.shields.io/github/forks/shahenshashaik888/synapse-ai?style=for-the-badge)
![GitHub issues](https://img.shields.io/github/issues/shahenshashaik888/synapse-ai?style=for-the-badge)
![MIT License](https://img.shields.io/badge/License-MIT-success?style=for-the-badge)
![Python](https://img.shields.io/badge/Python-3.10+-3776AB?style=for-the-badge\&logo=python\&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=for-the-badge\&logo=fastapi\&logoColor=white)
![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge\&logo=react\&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge\&logo=vite\&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge\&logo=docker\&logoColor=white)

### **An AI-powered platform that transforms resumes into career intelligence.**

**SYNAPSE AI** is a modern full-stack AI application that combines Resume Analysis, ATS Scoring, Semantic Job Matching, AI Interview Preparation, Career Analytics, and Local Large Language Models into a single intelligent platform.

Built with **FastAPI**, **React**, **Ollama**, **SQLite**, and deployed using **Render** & **Vercel**, SYNAPSE demonstrates scalable software architecture and production-ready engineering practices.

---

### 🚀 Live Architecture

```text
React + Vite
      │
      ▼
FastAPI REST API
      │
      ▼
Business Services
      │
 ┌────┼───────────────┐
 │    │               │
Resume Job Match Interview
 │    │               │
 └────┼───────────────┘
      │
Analytics Engine
      │
      ▼
Ollama AI Models
      │
      ▼
SQLite Database
```

</div>

---

# 📌 Why SYNAPSE?

Most resume checkers only generate a score.

**SYNAPSE goes far beyond that.**

It creates a complete AI-driven career intelligence ecosystem capable of understanding resumes, comparing them with job descriptions, identifying skill gaps, generating personalized interview questions, monitoring career growth, and providing actionable insights—all through one intuitive interface.

Whether you're a student preparing for internships or a professional targeting your next opportunity, SYNAPSE acts as your personal AI career assistant.

---

# ✨ Key Features

## 📄 Resume Intelligence

* ATS Resume Analysis
* PDF Resume Parsing
* Resume Scoring
* Skill Extraction
* Missing Skill Detection
* AI Resume Feedback
* Resume Optimization Suggestions

## 🎯 AI Job Matching

* Semantic Resume Matching
* Job Description Analysis
* Compatibility Score
* Skill Gap Identification
* AI Career Recommendations

## 🎤 Interview Intelligence

* Personalized Mock Interviews
* HR Question Generator
* Technical Question Generator
* AI Feedback Engine
* Interview Readiness Assessment

## 📊 Analytics Dashboard

* Resume Performance History
* Career Readiness Tracking
* Interactive Charts
* Growth Analytics
* AI Insights

## 🤖 AI Engine

Powered locally using **Ollama** with support for:

* Llama 3
* Mistral
* Future Open-Source Models

---

# 🏗 Tech Stack

| Layer           | Technologies                                              |
| --------------- | --------------------------------------------------------- |
| Frontend        | React 18 • Vite • Tailwind CSS • Framer Motion • Recharts |
| Backend         | FastAPI • Python • Uvicorn                                |
| AI              | Ollama • Llama 3 • Mistral                                |
| Database        | SQLite                                                    |
| Deployment      | Render • Vercel • Docker                                  |
| Version Control | Git & GitHub                                              |

---

# 📂 Project Structure

```text
synapse-ai
│
├── backend
│   ├── api
│   ├── core
│   ├── repositories
│   ├── services
│   ├── database
│   ├── models
│   └── main.py
│
├── frontend
│   ├── public
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   ├── hooks
│   │   ├── styles
│   │   ├── utils
│   │   └── assets
│
├── docker-compose.yml
├── render.yaml
├── vercel.json
├── README.md
└── LICENSE
```

---

# 🚀 Local Installation

```bash
git clone https://github.com/shahenshashaik888/synapse-ai.git

cd synapse-ai
```

### Backend

```bash
cd backend

python -m venv venv

# Windows
venv\Scripts\activate

pip install -r requirements.txt

uvicorn main:app --reload
```

Runs at:

```
http://localhost:8000
```

---

### Frontend

```bash
cd frontend

npm install

npm run dev
```

Runs at:

```
http://localhost:5173
```

---

# 🐳 Docker

```bash
docker-compose up --build
```

---

# ☁️ Deployment

## Frontend

**Platform:** Vercel

```env
VITE_API_URL=https://YOUR_RENDER_BACKEND_URL.onrender.com
```

---

## Backend

**Platform:** Render

Start Command

```bash
uvicorn main:app --host 0.0.0.0 --port $PORT
```

---

# 🔒 Production Highlights

* Modular Architecture
* Repository Pattern
* Environment-Based Configuration
* Dockerized Deployment
* Lazy Loading
* Structured Logging
* Secure File Validation
* RESTful API Design
* AI Service Layer
* Future PostgreSQL Ready

---

# 🗺 Roadmap

* AI Career Coach
* Resume Generator
* GitHub Profile Analyzer
* LinkedIn Optimization
* Portfolio Review
* Voice Interview Simulator
* Enterprise Dashboard
* AI Mentor

---

# 🤝 Contributing

Contributions are welcome.

1. Fork the repository.
2. Create your feature branch.
3. Commit your changes.
4. Push to your branch.
5. Open a Pull Request.

---

# 📜 License

This project is licensed under the **MIT License**.

---

# 👨‍💻 Developer

### **Shahensha Shaik**

AI Developer • Full Stack Developer • Data Science Enthusiast

GitHub: **https://github.com/shahenshashaik888**

---

<div align="center">

### ⭐ Star this repository if you found it useful!

**Building the future of AI-powered career intelligence, one intelligent feature at a time.**

</div>
