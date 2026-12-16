
import pandas as pd
import numpy as np

from xgboost import XGBRegressor
from sklearn.metrics import mean_absolute_error


def load_sales_data(file_path):
    df = pd.read_csv(file_path)

    df["date"] = pd.to_datetime(df["date"])

    df = df.drop_duplicates(
        subset=["date", "product_id"]
    )

    df = df.dropna(
        subset=["date", "product_id", "quantity_sold"]
    )

    df = df.sort_values(
        ["product_id", "date"]
    )

    return df


def create_features(df):
    df = df.copy()

    df["day_of_week"] = df["date"].dt.dayofweek
    df["day_of_month"] = df["date"].dt.day
    df["month"] = df["date"].dt.month

    df["lag_1"] = (
        df.groupby("product_id")["quantity_sold"].shift(1)
    )

    df["lag_7"] = (
        df.groupby("product_id")["quantity_sold"].shift(7)
    )

    df["rolling_mean_7"] = (
        df.groupby("product_id")["quantity_sold"]
        .transform(lambda x: x.shift(1).rolling(7).mean())
    )

    return df.dropna().copy()


def train_forecasting_model(df):

    df = create_features(df)

    features = [
        "day_of_week",
        "day_of_month",
        "month",
        "lag_1",
        "lag_7",
        "rolling_mean_7",
        "promotion",
        "unit_price"
    ]

    results = {}

    for product_id in df["product_id"].unique():

        product_data = df[
            df["product_id"] == product_id
        ].copy()

        product_data = product_data.sort_values("date")

        split_index = int(len(product_data) * 0.8)

        train_data = product_data.iloc[:split_index]
        test_data = product_data.iloc[split_index:]

        X_train = train_data[features]
        y_train = train_data["quantity_sold"]

        X_test = test_data[features]
        y_test = test_data["quantity_sold"]

        model = XGBRegressor(
            n_estimators=200,
            max_depth=4,
            learning_rate=0.05,
            objective="reg:squarederror",
            random_state=42
        )

        model.fit(X_train, y_train)

        predictions = model.predict(X_test)

        mae = mean_absolute_error(
            y_test,
            predictions
        )

        results[product_id] = {
            "model": model,
            "mae": round(float(mae), 2),
            "last_date": product_data["date"].max(),
            "last_rows": product_data.tail(7).copy(),
            "features": features
        }

    return results


def forecast_demand(file_path):

    df = load_sales_data(file_path)

    results = train_forecasting_model(df)

    forecasts = []

    for product_id, result in results.items():

        model = result["model"]
        last_rows = result["last_rows"].copy()

        for day in range(1, 8):

            forecast_date = (
                result["last_date"]
                + pd.Timedelta(days=day)
            )

            previous_sales = last_rows["quantity_sold"].tolist()

            features = pd.DataFrame([{
                "day_of_week": forecast_date.dayofweek,
                "day_of_month": forecast_date.day,
                "month": forecast_date.month,
                "lag_1": previous_sales[-1],
                "lag_7": previous_sales[0],
                "rolling_mean_7": np.mean(previous_sales),
                "promotion": 0,
                "unit_price": last_rows.iloc[-1]["unit_price"]
            }])

            prediction = max(
                0,
                float(model.predict(features)[0])
            )

            forecasts.append({
                "product_id": product_id,
                "forecast_date": forecast_date.strftime("%Y-%m-%d"),
                "predicted_demand": round(prediction, 2),
                "model_mae": result["mae"]
            })

            last_rows = pd.concat([
                last_rows,
                pd.DataFrame([{
                    "date": forecast_date,
                    "product_id": product_id,
                    "quantity_sold": prediction,
                    "unit_price": last_rows.iloc[-1]["unit_price"],
                    "promotion": 0
                }])
            ], ignore_index=True)

    return forecasts
