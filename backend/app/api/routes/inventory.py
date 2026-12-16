
from fastapi import APIRouter, HTTPException

from app.services.inventory_agent import run_inventory_agent

router = APIRouter(
    prefix="/api/v1/inventory",
    tags=["Inventory Intelligence"]
)


@router.get("/analyze")
def analyze_inventory_api():

    try:
        result = run_inventory_agent()

        return {
            "status": "success",
            "message": "Inventory analysis completed successfully.",
            "data": result
        }

    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail=f"Inventory analysis failed: {str(error)}"
        )
