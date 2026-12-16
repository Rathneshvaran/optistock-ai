
from fastapi import APIRouter, UploadFile, File, HTTPException
from pathlib import Path
import tempfile

from app.services.process_mining import run_process_analysis

router = APIRouter(
    prefix="/api/v1/process",
    tags=["Process Intelligence"]
)


@router.post("/analyze")
async def analyze_process(file: UploadFile = File(...)):

    if not file.filename.lower().endswith(".csv"):
        raise HTTPException(
            status_code=400,
            detail="Please upload a CSV file."
        )

    temp_path = None

    try:
        contents = await file.read()

        if not contents:
            raise HTTPException(
                status_code=400,
                detail="Uploaded CSV file is empty."
            )

        with tempfile.NamedTemporaryFile(
            mode="wb",
            suffix=".csv",
            delete=False
        ) as temp_file:

            temp_file.write(contents)
            temp_path = Path(temp_file.name)

        result = run_process_analysis(temp_path)

        return {
            "status": "success",
            "message": "Process analysis completed successfully.",
            "data": result
        }

    except HTTPException:
        raise

    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail=f"Process analysis failed: {str(error)}"
        )

    finally:
        if temp_path and temp_path.exists():
            temp_path.unlink()
