# Alfa

- `backend/` — FastAPI (Python 3.11)
- `frontend/` — Next.js (TypeScript, App Router, Tailwind)

## Backend

```bash
cd backend
python3.11 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
fastapi dev app/main.py     # http://localhost:8000, docs at /docs
pytest
```

## Frontend

```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev                 # http://localhost:3000
```
