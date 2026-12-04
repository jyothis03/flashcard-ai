import uuid

jobs: dict = {}

def create_job() -> str:
    job_id = str(uuid.uuid4())
    jobs[job_id] = {"status": "processing"}
    return job_id

def get_job_status(job_id: str) -> dict | None:
    return jobs.get(job_id)
