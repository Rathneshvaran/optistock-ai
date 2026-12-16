
import pandas as pd
import random
import math
from datetime import datetime, timedelta

random.seed(42)

products = {
    "SKU001": {"base_demand": 50, "price": 500},
    "SKU002": {"base_demand": 35, "price": 800},
    "SKU003": {"base_demand": 70, "price": 250}
}

sales_records = []

start_date = datetime(2026, 1, 1)

for sku, details in products.items():

    for day in range(180):

        current_date = start_date + timedelta(days=day)

        seasonal_effect = 1 + 0.2 * math.sin(
            2 * math.pi * day / 30
        )

        trend_effect = 1 + (day * 0.001)

        weekly_effect = 1.15 if current_date.weekday() in [5, 6] else 1

        promotion = random.choice([0, 0, 0, 1])

        promotion_effect = 1.4 if promotion else 1

        expected_demand = (
            details["base_demand"]
            * seasonal_effect
            * trend_effect
            * weekly_effect
            * promotion_effect
        )

        quantity_sold = max(
            0,
            round(random.gauss(expected_demand, 5))
        )

        sales_records.append({
            "date": current_date.strftime("%Y-%m-%d"),
            "product_id": sku,
            "quantity_sold": quantity_sold,
            "unit_price": details["price"],
            "promotion": promotion
        })

df = pd.DataFrame(sales_records)

df = df.drop_duplicates(
    subset=["date", "product_id"]
)

df = df.dropna()

df = df.sort_values(
    ["product_id", "date"]
)

output_path = "backend/data/sales_data.csv"

df.to_csv(output_path, index=False)

print("SALES DATA GENERATED SUCCESSFULLY!")
print("Total records:", len(df))
print("Total products:", df["product_id"].nunique())
print("Saved to:", output_path)

print("\nDATA PREVIEW:")
print(df.head(10))
