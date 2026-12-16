
from pathlib import Path

from app.services.forecasting import forecast_demand

project_folder = Path(__file__).resolve().parents[2]

sales_file = (
    project_folder / "backend" / "data" / "sales_data.csv"
)

print("\n========== OPTISTOCK DEMAND FORECASTING ==========")

forecasts = forecast_demand(sales_file)

print("\nTOTAL FORECASTS:", len(forecasts))

print("\n7-DAY DEMAND FORECASTS:")

for item in forecasts:
    print(item)

print("\nFORECASTING COMPLETED SUCCESSFULLY!")
