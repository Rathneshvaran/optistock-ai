# OptiStock AI Frontend

A clean, responsive Modern Enterprise React dashboard for the OptiStock AI Demand, Inventory and Process Intelligence APIs.

## Requirements
- Node.js 20+ recommended
- The OptiStock FastAPI backend running at `http://127.0.0.1:8000`

## Install and run
Open a terminal in this `frontend` folder:

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

## Backend connection
Vite proxies `/api/*` and `/health` to `http://127.0.0.1:8000`, so the browser does not need a separate CORS configuration during local development.

Start the backend separately from the project root:

```powershell
$env:PYTHONPATH="backend"
uvicorn app.main:app --reload
```

## Connected endpoints
- `GET /api/v1/demand/forecast`
- `GET /api/v1/inventory/analyze`
- `POST /api/v1/process/analyze` (multipart CSV field: `file`)
- `GET /health`

The dashboard shows a clear connection state and sample-data fallback if the API is unavailable. Sample values are illustrative, not live results.
