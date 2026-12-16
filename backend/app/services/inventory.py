
import pandas as pd


def calculate_stockout_risk(
    product_id,
    current_stock,
    forecasted_demand
):

    if current_stock < 0 or forecasted_demand < 0:
        raise ValueError("Stock and demand cannot be negative.")

    if forecasted_demand == 0:
        risk_percentage = 0
    else:
        risk_percentage = max(
            0,
            min(
                100,
                ((forecasted_demand - current_stock)
                 / forecasted_demand) * 100
            )
        )

    if current_stock == 0 and forecasted_demand > 0:
        risk_level = "CRITICAL"
    elif current_stock < forecasted_demand * 0.5:
        risk_level = "HIGH"
    elif current_stock < forecasted_demand:
        risk_level = "MEDIUM"
    else:
        risk_level = "LOW"

    return {
        "product_id": product_id,
        "current_stock": current_stock,
        "forecasted_demand": round(forecasted_demand, 2),
        "stockout_risk_percentage": round(risk_percentage, 2),
        "risk_level": risk_level
    }


def analyze_inventory(inventory_file, forecasts):

    inventory = pd.read_csv(inventory_file)

    forecast_df = pd.DataFrame(forecasts)

    demand_summary = (
        forecast_df.groupby("product_id")["predicted_demand"]
        .sum()
        .reset_index()
    )

    results = []

    for _, row in inventory.iterrows():

        product_id = row["product_id"]

        matching_demand = demand_summary[
            demand_summary["product_id"] == product_id
        ]

        if matching_demand.empty:
            continue

        forecasted_demand = float(
            matching_demand.iloc[0]["predicted_demand"]
        )

        result = calculate_stockout_risk(
            product_id,
            int(row["current_stock"]),
            forecasted_demand
        )

        results.append(result)

    return results


# STEP 8: Calculate safety stock and reorder points
def calculate_reorder_parameters(
    sales_file,
    lead_time_days=7,
    service_level_factor=1.65
):

    df = pd.read_csv(sales_file)

    results = []

    for product_id, group in df.groupby("product_id"):

        daily_demand = group["quantity_sold"]

        average_demand = float(daily_demand.mean())

        demand_std = float(daily_demand.std())

        safety_stock = (
            service_level_factor
            * demand_std
            * (lead_time_days ** 0.5)
        )

        reorder_point = (
            average_demand * lead_time_days
        ) + safety_stock

        results.append({
            "product_id": product_id,
            "average_daily_demand": round(average_demand, 2),
            "daily_demand_std": round(demand_std, 2),
            "lead_time_days": lead_time_days,
            "safety_stock": round(safety_stock),
            "reorder_point": round(reorder_point)
        })

    return results


# STEP 10: Inventory optimization and reorder recommendations
def optimize_inventory(
    inventory_file,
    sales_file,
    target_days=14,
    lead_time_days=7
):

    inventory = pd.read_csv(inventory_file)
    sales = pd.read_csv(sales_file)

    results = []

    for _, item in inventory.iterrows():

        product_id = item["product_id"]
        current_stock = int(item["current_stock"])

        product_sales = sales[
            sales["product_id"] == product_id
        ]

        if product_sales.empty:
            continue

        average_daily_demand = float(
            product_sales["quantity_sold"].mean()
        )

        demand_std = float(
            product_sales["quantity_sold"].std()
        )

        safety_stock = (
            1.65 * demand_std * (lead_time_days ** 0.5)
        )

        reorder_point = (
            average_daily_demand * lead_time_days
        ) + safety_stock

        target_stock = (
            average_daily_demand
            * (target_days + lead_time_days)
        ) + safety_stock

        recommended_order = max(
            0,
            round(target_stock - current_stock)
        )

        if current_stock <= reorder_point:
            action = "REORDER NOW"
        else:
            action = "STOCK SUFFICIENT"

        results.append({
            "product_id": product_id,
            "current_stock": current_stock,
            "reorder_point": round(reorder_point),
            "target_stock": round(target_stock),
            "recommended_order_quantity": recommended_order,
            "action": action
        })

    return results
