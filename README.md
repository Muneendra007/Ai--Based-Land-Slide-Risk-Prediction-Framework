# Predictive Landslide Risk Assessment and Early Warning Framework

> **Subtitle:** AI-Based Landslide Risk Monitoring and Early Warning System

A software-only web platform designed to collect environmental, geological, and meteorological data, predict landslide occurrences using machine learning, and deliver actionable early warning alerts across susceptible geographical zones (with long-term focus across India).


---

## 1. Project Objective

The goal of this system is to provide an end-to-end predictive risk assessment platform that can:
- Collect real-world rainfall and weather data.
- Collect geographical and terrain parameters (slope, aspect, elevation, soil type).
- Integrate historical landslide occurrence records.
- Ingest and process satellite-derived environmental indicators.
- Predict landslide susceptibility and short-term risk using Machine Learning models.
- Visualize spatial hazard maps on an interactive GIS map.
- Trigger and broadcast multi-level early warning alerts.
- Present dashboards, risk analytics, and comprehensive historical incident reports.

--- 

## 2. Technology Stack

### Frontend
- **Framework & Language:** React.js, TypeScript
- **Tooling:** Vite
- **Styling:** Tailwind CSS (via `@tailwindcss/vite`)
- **Routing:** React Router DOM
- **HTTP Client:** Axios
- **Mapping:** Leaflet.js (`leaflet`, `@types/leaflet`)
- **Data Visualization:** Recharts

### Backend
- **Language & Runtime:** Python 3.10+
- **Framework:** FastAPI
- **ASGI Server:** Uvicorn
- **Data Validation & Settings:** Pydantic v2
- **ORM / Database Layer (Upcoming):** SQLAlchemy

### Database (Planned)
- PostgreSQL with PostGIS extension for spatial querying.

### Machine Learning & Data Processing (Planned)
- Pandas, NumPy, Scikit-learn, XGBoost, GeoPandas.

---

## 3. Project Directory Structure

```text
landslide-prediction-system/
│
├── frontend/                     # React + TypeScript + Vite frontend
│   ├── src/
│   │   ├── App.tsx               # Main application routing and landing page
│   │   ├── main.tsx              # Application entry point
│   │   └── index.css             # Tailwind CSS imports
│   ├── package.json
│   ├── tsconfig.json
│   └── vite.config.ts
│
├── backend/                      # FastAPI Python backend
│   ├── app/
│   │   ├── routers/              # API route controllers (future modular routers)
│   │   ├── services/             # Core business logic and external services
│   │   ├── models/               # SQLAlchemy ORM models (database phase)
│   │   ├── schemas/              # Pydantic validation schemas
│   │   ├── __init__.py
│   │   └── main.py               # FastAPI entry point, CORS, root & health endpoints
│   ├── venv/                     # Python virtual environment (gitignored)
│   └── requirements.txt          # Python dependencies
│
├── data/                         # Data storage pipelines (gitignored data files)
│   ├── raw/                      # Unprocessed meteorological and geographical files
│   ├── processed/                # Normalized and cleaned datasets
│   └── final_dataset/            # ML-ready merged training datasets
│
├── data_collection/              # Scripts for weather and geological data gathering
│
├── preprocessing/                # Feature engineering, cleaning, and raster processing
│
├── ml_model/                     # Machine learning workflows
│   ├── training/                 # Model training scripts
│   ├── evaluation/               # Validation, confusion matrices, ROC-AUC metrics
│   └── saved_models/             # Persisted model binaries (gitignored)
│
├── tests/                        # Automated unit and integration test suites
│
├── docs/                         # Architecture, schemas, and API documentation
│
├── .gitignore                    # Version control ignore rules
└── README.md                     # Project documentation
```

---

## 4. Installation & Startup Commands

### Option A: Run Anywhere with Docker (Recommended for Teammates)

Requires **Docker Desktop** (or Docker Engine + Compose).

1. **Using Docker Compose (runs Frontend + Backend containers):**
   ```powershell
   docker compose up --build
   ```
   - **Frontend:** [http://localhost:5173](http://localhost:5173)
   - **Backend:** [http://127.0.0.1:8000](http://127.0.0.1:8000) (API docs at `/docs`)

2. **Or using the single root `Dockerfile`:**
   ```powershell
   docker build -t landslide-risk-framework .
   docker run -p 5173:5173 -p 8000:8000 landslide-risk-framework
   ```

---

### Option B: Local Manual Setup (Without Docker)

### Prerequisites
- Node.js (v18+ or v22 LTS recommended)
- Python (v3.10+ recommended)
- Git

---

### Frontend Setup

1. **Navigate to the frontend folder:**
   ```powershell
   cd frontend
   ```

2. **Install dependencies:**
   ```powershell
   npm install
   ```

3. **Start development server:**
   ```powershell
   npm run dev
   ```
   *The frontend runs on [http://localhost:5173](http://localhost:5173).*

4. **Build production bundle:**
   ```powershell
   npm run build
   ```

---

### Backend Setup

1. **Navigate to the backend folder:**
   ```powershell
   cd backend
   ```

2. **Create and activate a virtual environment (Windows PowerShell):**
   ```powershell
   python -m venv venv
   .\venv\Scripts\Activate.ps1
   ```

3. **Install dependencies:**
   ```powershell
   pip install -r requirements.txt
   ```

4. **Start the FastAPI development server:**
   ```powershell
   uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
   ```
   *Interactive API documentation is accessible at [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs).*

---

## 5. Development Roadmap

### Phase 1: Project Foundation (Current Phase)
- [x] Initial project directory structure established.
- [x] React + TypeScript + Vite + Tailwind CSS initialized and verified.
- [x] React Router entry point configured with initial landing view.
- [x] FastAPI backend scaffolded with virtual environment and `requirements.txt`.
- [x] CORS middleware configured for frontend communication.
- [x] `GET /` and `GET /health` endpoints created and verified.
- [x] Git initialized with clean `.gitignore` rules.

### Phase 2: Data Sourcing & Ingestion (Future)
- Define schema for meteorological (rainfall) and geological (slope, elevation, soil) data.
- Collect historical landslide event inventories.
- Develop scheduled ingestion pipelines.

### Phase 3: Spatial Database & Storage (Future)
- Configure PostgreSQL with PostGIS extension.
- Create SQLAlchemy models and migrations for spatial queries.

### Phase 4: Machine Learning Pipeline (Future)
- Feature engineering (antecedent rainfall indices, slope stability factor).
- Train baseline classification and ensemble models (RandomForest, XGBoost).
- Evaluate performance metrics (Precision, Recall, ROC-AUC).

### Phase 5: GIS Mapping & Early Warning Dashboard (Future)
- Build interactive Leaflet risk map on React frontend.
- Connect alerts and historical analytics graphs (Recharts).
- Implement early warning alert tier logic.

