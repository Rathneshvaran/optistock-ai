
from pathlib import Path

from app.services.forecasting import forecast_demand

from app.services.inventory import (
    analyze_inventory,
    calculate_reorder_parameters,
    optimize_inventory
)

project_folder = Path(__file__).resolve().parents[2]

sales_file = (
    project_folder / "backend" / "data" / "sales_data.csv"
)

inventory_file = (
    project_folder / "backend" / "data" / "inventory_data.csv"
)

print("\n========== OPTISTOCK INVENTORY INTELLIGENCE ==========")

# STEP 1: Forecast demand
forecasts = forecast_demand(sales_file)

# STEP 2: Calculate stockout risks
results = analyze_inventory(inventory_file, forecasts)

print("\nSTOCKOUT RISK ANALYSIS:")

for item in results:
    print(item)

# STEP 3: Calculate safety stock and reorder points
reorder_results = calculate_reorder_parameters(
    sales_file,
    lead_time_days=7,
    service_level_factor=1.65
)

print("\nSAFETY STOCK AND REORDER POINTS:")

for item in reorder_results:
    print(item)

# STEP 4: Optimize inventory
optimization_results = optimize_inventory(
    inventory_file,
    sales_file,
    target_days=14,
    lead_time_days=7
)

print("\nINVENTORY OPTIMIZATION:")

for item in optimization_results:
    print(item)

print("\nINVENTORY ANALYSIS COMPLETED SUCCESSFULLY!")
