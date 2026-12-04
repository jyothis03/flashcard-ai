from fastapi import APIRouter, HTTPException, Depends
from sqlmodel import Session, select
from app.core.database import get_session
from app.components.jobs.schemas import StatusResponse
from app.components.jobs.service import get_job_status

from app.components.flashcards.models import Deck, FlashcardDB
from app.components.flashcards.schemas import FlashcardDeck, Flashcard

router = APIRouter()

@router.get("/status/{job_id}", response_model=StatusResponse)
async def get_status(job_id: str, session: Session = Depends(get_session)):
    job = get_job_status(job_id)

    if job is None:
        raise HTTPException(
            status_code=404,
            detail="Job not found"
        )
    
    if job["status"] == "done":
        deck_id = job["deck_id"]
        deck = session.get(Deck, deck_id)
        if deck:
            # Fetch all FlashcardDB rows where deck_id matches
            cards = session.exec(select(FlashcardDB).
            where(FlashcardDB.deck_id == deck_id)).all()

            # 4. Convert the database rows back into normal Pydantic schemas for the API
            pydantic_cards = [Flashcard(card_front=c.card_front, 
            card_back=c.card_back) for c in cards]

            result = FlashcardDeck(
                cards=pydantic_cards,
                total_cards=deck.total_cards,
                source_filename=deck.source_filename
            )
            
            return StatusResponse(
                job_id=job_id,
                status="done",
                result=result
            )
        else:
            raise HTTPException(status_code=500, detail="Deck not found in database")

    if job["status"] == "error":
        return StatusResponse(
            job_id=job_id,
            status="error",
            detail=job["detail"]
        )    

    return StatusResponse(
        job_id=job_id,
        status="processing"
    )
