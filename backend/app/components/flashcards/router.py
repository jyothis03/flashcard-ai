from fastapi import APIRouter, UploadFile, File, HTTPException, BackgroundTasks
from app.core.config import MAX_FILE_SIZE_BYTES, MAX_FILE_SIZE_MB
from app.components.jobs.service import create_job
from app.components.jobs.tasks import process_pdf_job
from app.components.jobs.schemas import JobResponse

router = APIRouter()

@router.post("/upload", response_model=JobResponse)
async def upload_file(background_tasks: BackgroundTasks, file: UploadFile = File(...) ):
    if file.content_type != "application/pdf":
        raise HTTPException(
            status_code=400,
            detail="Only PDF files are accepted"
        )

    file_bytes = await file.read()

    if len(file_bytes) > MAX_FILE_SIZE_BYTES:
        raise HTTPException(
            status_code=413,
            detail=f"File too large. Maximum size is {MAX_FILE_SIZE_MB}MB."
        )

    if len(file_bytes) == 0:
        raise HTTPException(
            status_code=400,
            detail="Uploaded file is empty."
        )

    job_id = create_job()
    background_tasks.add_task(process_pdf_job, job_id, file_bytes, file.filename)

    return JobResponse(
        job_id=job_id,
        status="processing",
        message="File received. Flashcards are being generated."
    )
