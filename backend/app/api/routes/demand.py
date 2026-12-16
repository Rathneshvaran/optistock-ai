
from fastapi import APIRouter, HTTPException

from app.services.demand_agent import run_demand_agent

router = APIRouter(
    prefix="/api/v1/demand",
    tags=["Demand Intelligence"]
)


@router.get("/forecast")
def get_demand_forecast():

    try:
        result = run_demand_agent()

        return {
            "status": "success",
            "message": "Demand forecasting completed successfully.",
            "data": result
        }

    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail=f"Demand forecasting failed: {str(error)}"
        )
