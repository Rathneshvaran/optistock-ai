
from pathlib import Path

from app.services.forecasting import forecast_demand

from app.services.inventory import (
    analyze_inventory,
    calculate_reorder_parameters,
    optimize_inventory
)


PROJECT_FOLDER = Path(__file__).resolve().parents[3]

SALES_FILE = (
    PROJECT_FOLDER / "backend" / "data" / "sales_data.csv"
)

INVENTORY_FILE = (
    PROJECT_FOLDER / "backend" / "data" / "inventory_data.csv"
)


def run_inventory_agent():

    forecasts = forecast_demand(SALES_FILE)

    stockout_results = analyze_inventory(
        INVENTORY_FILE,
        forecasts
    )

    reorder_results = calculate_reorder_parameters(
        SALES_FILE,
        lead_time_days=7,
        service_level_factor=1.65
    )

    optimization_results = optimize_inventory(
        INVENTORY_FILE,
        SALES_FILE,
        target_days=14,
        lead_time_days=7
    )

    return {
        "agent": "Inventory Intelligence Agent",
        "status": "success",
        "products_analyzed": len(stockout_results),
        "stockout_risks": stockout_results,
        "reorder_parameters": reorder_results,
        "optimization": optimization_results
    }
