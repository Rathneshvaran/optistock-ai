
# OptiStock AI

AI-powered e-commerce order and fulfilment intelligence platform.

## Project Overview

OptiStock AI analyses operational workflows, predicts product demand, identifies inventory risks and recommends corrective actions.

## Technology Stack

- Python
- FastAPI
- XGBoost
- PM4Py
- Pandas
- NumPy
- Scikit-learn

## Main Modules

### 1. Demand Intelligence

- Historical sales data generation and cleaning.
- XGBoost demand forecasting.
- Seven-day demand predictions.
- Forecast accuracy evaluation.

API:
GET /api/v1/demand/forecast

### 2. Inventory Intelligence

- Stockout risk analysis.
- Safety stock calculation.
- Reorder point calculation.
- Inventory optimization.
- Recommended order quantities.

API:
GET /api/v1/inventory/analyze

### 3. Process Intelligence

- Workflow discovery.
- Bottleneck identification.
- Workflow deviation analysis.
- Department performance.
- Process improvement recommendations.

API:
POST /api/v1/process/analyze

## Project Structure

backend/
  app/
    api/
      routes/
    services/
    main.py
  data/
  tests/

requirements.txt
README.md

## Installation

Create a virtual environment:

python -m venv venv

Activate it on Windows:

.\venv\Scripts\Activate.ps1

Install dependencies:

pip install -r requirements.txt

## Run the Application

From the project root:

$env:PYTHONPATH="backend"

uvicorn app.main:app --reload

## API Documentation

http://127.0.0.1:8000/docs

## Health Check

http://127.0.0.1:8000/health

## Project Status

Local implementation and initial API testing completed for Demand, Inventory and Process Intelligence.

Full team integration and deployment are pending.
