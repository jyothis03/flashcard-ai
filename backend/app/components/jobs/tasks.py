from sqlmodel import Session
from app.core.database import engine
from app.components.jobs.service import jobs
from app.components.flashcards.service import generate_deck_from_pdf
from app.components.flashcards.models import Deck, FlashcardDB

def process_pdf_job(job_id: str, file_bytes: bytes, filename: str):
    try:
        pydantic_deck = generate_deck_from_pdf(file_bytes, filename)
        
        with Session(engine) as session:
            
            db_deck = Deck(
                source_filename=pydantic_deck.source_filename,
                total_cards=pydantic_deck.total_cards
            )
            session.add(db_deck)      
            session.commit()        

            session.refresh(db_deck)
            # Fetch the new ID that Postgres just generated (e.g. ID #1)

            for card in pydantic_deck.cards:
                db_card = FlashcardDB(
                    deck_id=db_deck.id,           # Link it using our new Deck ID!
                    card_front=card.card_front,
                    card_back=card.card_back
                )             
                session.add(db_card)

            session.commit()
            
            # 3. Update the job tracking dictionary
            jobs[job_id] = {"status": "done", "deck_id": db_deck.id}
            
    except Exception as e:
        jobs[job_id] = {"status": "error", "detail": str(e)} 
