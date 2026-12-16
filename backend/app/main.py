
from fastapi import FastAPI

from app.api.routes.process import router as process_router
from app.api.routes.demand import router as demand_router
from app.api.routes.inventory import router as inventory_router


app = FastAPI(
    title="OptiStock AI",
    description="AI-powered order and inventory intelligence platform",
    version="1.0.0"
)


# Register all module APIs
app.include_router(process_router)
app.include_router(demand_router)
app.include_router(inventory_router)


@app.get("/")
def home():
    return {
        "message": "Welcome to OptiStock AI",
        "status": "running"
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "modules": [
            "Process Intelligence",
            "Demand Intelligence",
            "Inventory Intelligence"
        ]
    }
