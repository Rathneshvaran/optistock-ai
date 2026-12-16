
# OptiStock AI - Process Intelligence Module

## Owner
Member 2 - Process Mining Engineer

## Technology Stack
- Python
- PM4Py
- Pandas
- FastAPI
- Uvicorn

## API Endpoint

POST /api/v1/process/analyze

## Purpose
Analyses purchase order workflow event logs and identifies operational bottlenecks, workflow deviations and department performance.

## Input

The API accepts a CSV file using multipart/form-data.

Required CSV columns:

- case_id
- activity
- timestamp
- department
- resource

## Output

The API returns JSON containing:

- status
- total_cases
- total_events
- workflow
- bottlenecks
- recommendations
- deviations
- department_performance

Bottleneck results also include:

- affected_cases
- average_delay_hours
- severity
- priority_score
- priority

## Local Setup

1. Install Python.
2. Create and activate a virtual environment.
3. Install dependencies:

   pip install -r requirements.txt

4. Start the API from the project root:

   $env:PYTHONPATH="backend"
   uvicorn app.main:app --reload

## API Documentation

http://127.0.0.1:8000/docs

## Health Check

GET /health

## Integration Notes

- Member 3 can call the Process Intelligence endpoint from the backend.
- Member 4 can consume the JSON response for frontend visualizations.
- The CSV must contain all five required columns.
- The local URL works only on the computer running the server.
- For team access, the service must be hosted or exposed through an agreed network configuration.
