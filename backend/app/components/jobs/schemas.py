from pydantic import BaseModel
from typing import Optional
from app.components.flashcards.schemas import FlashcardDeck

class JobResponse(BaseModel):
    job_id: str
    status: str
    message: str

class StatusResponse(BaseModel):
    job_id: str
    status: str
    result: Optional[FlashcardDeck] = None
    detail: Optional[str] = None 
