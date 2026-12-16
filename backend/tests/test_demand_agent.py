
from app.services.demand_agent import run_demand_agent

print("\n========== OPTISTOCK DEMAND AI AGENT ==========")

result = run_demand_agent()

print("\nAGENT:", result["agent"])
print("STATUS:", result["status"])
print("PRODUCTS ANALYZED:", result["products_analyzed"])

print("\nDEMAND FORECAST SUMMARY:")

for product in result["forecasts"]:
    print("\nPRODUCT:", product["product_id"])
    print(
        "TOTAL 7-DAY DEMAND:",
        product["total_forecasted_demand"]
    )

    for forecast in product["daily_forecasts"]:
        print(forecast)

print("\nDEMAND AGENT COMPLETED SUCCESSFULLY!")
