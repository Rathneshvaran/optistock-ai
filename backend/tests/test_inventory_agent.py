
from app.services.inventory_agent import run_inventory_agent

print("\n========== OPTISTOCK INVENTORY AI AGENT ==========")

result = run_inventory_agent()

print("\nAGENT:", result["agent"])
print("STATUS:", result["status"])
print("PRODUCTS ANALYZED:", result["products_analyzed"])

print("\nSTOCKOUT RISKS:")
for item in result["stockout_risks"]:
    print(item)

print("\nREORDER PARAMETERS:")
for item in result["reorder_parameters"]:
    print(item)

print("\nINVENTORY OPTIMIZATION:")
for item in result["optimization"]:
    print(item)

print("\nINVENTORY AGENT COMPLETED SUCCESSFULLY!")
