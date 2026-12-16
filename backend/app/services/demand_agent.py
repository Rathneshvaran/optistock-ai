
from pathlib import Path

from app.services.forecasting import forecast_demand


PROJECT_FOLDER = Path(__file__).resolve().parents[3]

SALES_FILE = (
    PROJECT_FOLDER / "backend" / "data" / "sales_data.csv"
)


def run_demand_agent():

    forecasts = forecast_demand(SALES_FILE)

    product_summary = {}

    for item in forecasts:

        product_id = item["product_id"]

        if product_id not in product_summary:
            product_summary[product_id] = {
                "product_id": product_id,
                "total_forecasted_demand": 0,
                "daily_forecasts": []
            }

        product_summary[product_id][
            "total_forecasted_demand"
        ] += item["predicted_demand"]

        product_summary[product_id][
            "daily_forecasts"
        ].append(item)

    results = []

    for product_id, data in product_summary.items():

        results.append({
            "product_id": product_id,
            "total_forecasted_demand": round(
                data["total_forecasted_demand"], 2
            ),
            "daily_forecasts": data["daily_forecasts"]
        })

    return {
        "agent": "Demand Intelligence Agent",
        "status": "success",
        "products_analyzed": len(results),
        "forecasts": results
    }
