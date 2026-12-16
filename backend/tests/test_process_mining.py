
from pathlib import Path
from app.services.process_mining import run_process_analysis

project_folder = Path(__file__).resolve().parents[2]

data_file = (
    project_folder / "backend" / "data" / "workflow_events.csv"
)

result = run_process_analysis(data_file)

print("\n========== OPTISTOCK PROCESS INTELLIGENCE ==========")

print("\nTOTAL CASES:", result["total_cases"])
print("TOTAL EVENTS:", result["total_events"])

print("\nWORKFLOW:")
for item in result["workflow"]:
    print(item)

print("\nBOTTLENECKS:")
for item in result["bottlenecks"]:
    print(item)

print("\nRECOMMENDATIONS:")
for item in result["recommendations"]:
    print(item)

print("\nWORKFLOW DEVIATIONS:")
for item in result["deviations"]:
    print(item)

print("\nDEPARTMENT PERFORMANCE:")
for item in result["department_performance"]:
    print(item)

print("\nPROCESS MINING COMPLETED SUCCESSFULLY!")
