# Quill

A minimal notes app for jotting down and auto-saving personal notes in a clean two-pane editor.

---

## Project Architecture & Structure

This project has been scaffolded symmetrically using the standard VibeCoder project layout:

```text
/
├── frontend/              # Frontend React application (React + Vite + TS + MUI)
│   ├── src/               # UI components, layout, pages, services, store
│   ├── package.json       # Node package configuration
│   ├── vite.config.ts     # Vite configuration
│   └── tsconfig.json      # TypeScript compiler configuration
├── backend/               # Backend FastAPI application
│   ├── app/               # FastAPI controllers, routes, schemas, models
│   ├── main.py            # App execution entry point
│   └── requirements.txt   # Python package dependencies
├── .vibecoder/            # AI Agent builder metadata, plans, and summaries
│   ├── summary.md         # Full project features & build state summary (MUST TO READ BY AI AGENTS)
│   └── instructions.md    # Development & implementation constraints
├── .gitignore             # Git inclusion/exclusion rules
├── .dockerignore          # Docker build exclusion rules
└── .editorconfig          # Standardized code editor configurations
```

---

## Getting Started

### Frontend (React + Vite)
1. Navigate to the `frontend/` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
The frontend will run locally on [http://localhost:3000](http://localhost:3000).

### Backend (FastAPI)
1. Navigate to the `backend/` directory:
   ```bash
   cd backend
   ```
2. Create and activate a Python virtual environment:
   ```bash
   python -m venv .venv
   # On Windows
   .venv\Scripts\activate
   # On Linux/macOS
   source .venv/bin/activate
   ```
3. Install required packages:
   ```bash
   pip install -r requirements.txt
   ```
4. Run the Uvicorn server:
   ```bash
   uvicorn main:app --reload --port 8000
   ```
The backend API will run on [http://localhost:8000](http://localhost:8000) with interactive documentation available at `/docs`.

---

## Managed Deployment

This repository is ready for production deployments via Gitea, QCH, or RCH pipelines. The internal ports, scripts, and endpoints have been aligned with deployment standards.
