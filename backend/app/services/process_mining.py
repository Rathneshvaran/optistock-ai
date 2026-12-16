
import pandas as pd
import pm4py


# STEP 1: Load order event data
def load_event_log(file_path):
    df = pd.read_csv(file_path)
    df["timestamp"] = pd.to_datetime(df["timestamp"])
    df = df.sort_values(["case_id", "timestamp"])
    return df


# STEP 2: Discover the actual workflow
def discover_workflow(df):
    event_log = pm4py.format_dataframe(
        df.copy(),
        case_id="case_id",
        activity_key="activity",
        timestamp_key="timestamp"
    )

    dfg, starts, ends = pm4py.discover_dfg(event_log)

    workflow = []

    for (source, target), frequency in dfg.items():
        workflow.append({
            "from": source,
            "to": target,
            "frequency": int(frequency)
        })

    return workflow


# STEP 3: Calculate delays between activities
def calculate_delays(df):
    df = df.copy()

    df["next_timestamp"] = (
        df.groupby("case_id")["timestamp"].shift(-1)
    )

    df["delay_hours"] = (
        df["next_timestamp"] - df["timestamp"]
    ).dt.total_seconds() / 3600

    delays = (
        df.dropna(subset=["delay_hours"])
        .groupby("activity")["delay_hours"]
        .mean()
        .reset_index()
    )

    delays.columns = ["activity", "average_delay_hours"]

    return delays.sort_values(
        "average_delay_hours",
        ascending=False
    )


# STEP 4: Identify operational bottlenecks

def identify_bottlenecks(df, delays):
    bottlenecks = []

    df = df.copy()

    df["next_timestamp"] = (
        df.groupby("case_id")["timestamp"].shift(-1)
    )

    df["delay_hours"] = (
        df["next_timestamp"] - df["timestamp"]
    ).dt.total_seconds() / 3600

    for _, row in delays.iterrows():
        hours = float(row["average_delay_hours"])
        activity = row["activity"]

        if hours >= 24:
            severity = "HIGH"
        elif hours >= 8:
            severity = "MEDIUM"
        else:
            severity = "LOW"

        if hours >= 8:
            affected = df[
                (df["activity"] == activity) &
                (df["delay_hours"] >= 8)
            ]

            affected_cases = sorted(
                affected["case_id"].unique().tolist()
            )

            bottlenecks.append({
                "activity": activity,
                "average_delay_hours": round(hours, 2),
                "severity": severity,
                "affected_cases": affected_cases
            })

    return bottlenecks



# STEP 5: Generate corrective recommendations
def generate_recommendations(bottlenecks):
    recommendations = []

    for item in bottlenecks:

        if item["activity"] == "Manager Approval":
            suggestion = "Introduce automatic approval escalation."

        elif item["activity"] == "Supplier Order Sent":
            suggestion = "Automate supplier order processing."

        elif item["activity"] == "Stock Check":
            suggestion = "Introduce real-time inventory checking."

        else:
            suggestion = "Investigate and optimize this activity."

        recommendations.append({
            "activity": item["activity"],
            "suggestion": suggestion
        })

    return recommendations


# STEP 6: Run the complete process analysis
def run_process_analysis(file_path):
    df = load_event_log(file_path)

    workflow = discover_workflow(df)
    delays = calculate_delays(df)
    bottlenecks = identify_bottlenecks(df, delays)
    bottlenecks = calculate_impact_scores(bottlenecks)
    recommendations = generate_recommendations(bottlenecks)
    deviations = detect_workflow_deviations(df)
    department_performance = analyze_department_performance(df)

    return {
    "total_cases": int(df["case_id"].nunique()),
    "total_events": len(df),
    "workflow": workflow,
    "bottlenecks": bottlenecks,
    "recommendations": recommendations,
    "deviations": deviations,
    "department_performance": department_performance,
}



# STEP 7: Detect unusual workflow sequences
def detect_workflow_deviations(df):

    expected_workflow = [
        "Order Created",
        "Stock Check",
        "Purchase Requested",
        "Manager Approval",
        "Supplier Order Sent",
        "Goods Received"
    ]

    deviations = []

    for case_id, group in df.groupby("case_id"):

        actual_workflow = group.sort_values(
            "timestamp"
        )["activity"].tolist()

        skipped_activities = [
            activity
            for activity in expected_workflow
            if activity not in actual_workflow
        ]

        if skipped_activities:
            deviations.append({
                "case_id": case_id,
                "type": "MISSING_ACTIVITY",
                "missing_activities": skipped_activities
            })

        if actual_workflow != expected_workflow:
            deviations.append({
                "case_id": case_id,
                "type": "UNEXPECTED_SEQUENCE",
                "actual_workflow": actual_workflow
            })

    return deviations



# STEP 8: Analyse department performance
def analyze_department_performance(df):

    df = df.copy()

    df["next_timestamp"] = (
        df.groupby("case_id")["timestamp"].shift(-1)
    )

    df["delay_hours"] = (
        df["next_timestamp"] - df["timestamp"]
    ).dt.total_seconds() / 3600

    department_performance = (
        df.dropna(subset=["delay_hours"])
        .groupby("department")
        .agg(
            average_delay_hours=("delay_hours", "mean"),
            total_activities=("activity", "count")
        )
        .reset_index()
    )

    department_performance["average_delay_hours"] = (
        department_performance["average_delay_hours"].round(2)
    )

    return department_performance.sort_values(
        "average_delay_hours",
        ascending=False
    ).to_dict(orient="records")


# STEP 9: Calculate bottleneck impact scores
def calculate_impact_scores(bottlenecks):

    scored_bottlenecks = []

    for item in bottlenecks:

        delay = item["average_delay_hours"]
        affected_count = len(item["affected_cases"])

        score = delay * affected_count

        if score >= 48:
            priority = "CRITICAL"
        elif score >= 24:
            priority = "HIGH"
        elif score >= 8:
            priority = "MEDIUM"
        else:
            priority = "LOW"

        scored_bottlenecks.append({
            **item,
            "priority_score": round(score, 2),
            "priority": priority
        })

    return sorted(
        scored_bottlenecks,
        key=lambda x: x["priority_score"],
        reverse=True
    )
