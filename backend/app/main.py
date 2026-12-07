from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="Predictive Landslide Risk Assessment and Early Warning Framework API",
    description="Backend API for real-time monitoring and landslide risk assessment.",
    version="0.1.0",
)

# CORS configuration to allow local frontend access
origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def read_root():
    """Root endpoint welcoming users to the API."""
    return {
        "project": "Predictive Landslide Risk Assessment and Early Warning Framework",
        "message": "Welcome to the Landslide Early Warning System API",
        "status": "online",
        "version": "0.1.0",
    }


@app.get("/health")
def read_health():
    """Health check endpoint to verify backend service status."""
    return {
        "status": "healthy",
        "service": "backend",
        "details": "FastAPI service is running successfully.",
    }

