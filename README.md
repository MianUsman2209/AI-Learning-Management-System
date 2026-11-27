# AI Learning Management System

A modular learning platform with a FastAPI API and a React + Vite frontend.

## Requirements

- Python 3.11+
- Node.js 20+
- npm

## Run locally

1. Configure the API:

   ```powershell
   cd C:\Users\AdminUser\Desktop\lms\ai-learning-management-system\backend
   python -m venv venv
   .\venv\Scripts\python.exe -m pip install -r requirements.txt
   if (-not (Test-Path .env)) { Copy-Item .env.example .env }
   .\venv\Scripts\python.exe -m uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
   ```

   The API is available at `http://localhost:8000`; interactive docs are at
   `http://localhost:8000/docs`. SQLite is used by default. Set `DATABASE_URL`
   to a Neon PostgreSQL connection string to use PostgreSQL. Tables are created
   automatically when the API starts.

2. Configure and run the frontend in another terminal:

   ```powershell
   cd C:\Users\AdminUser\Desktop\lms\ai-learning-management-system\frontend
   npm.cmd install
   npm.cmd run dev
   ```

   Vite serves the app at `http://localhost:5173`. To access it from another
   device, use `http://192.168.0.31:5173`; the frontend selects the API host
   from the browser's current hostname.

   For subsequent runs, keep the backend and frontend commands in separate
   terminals. Use the existing virtual environment's Python and `npm.cmd`;
   no dependency reinstall or database migration is needed each time.

## AI tutor

The tutor works without an external AI service using course lesson content as
context. To enable generated answers through LangChain, set `AI_PROVIDER` to
`gemini` or `ollama` and configure the corresponding API key/model or local
Ollama URL/model in `backend/.env`.

## Tests

From `backend`, run `pytest`.