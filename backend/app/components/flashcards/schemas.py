from pydantic import BaseModel

class Flashcard(BaseModel):
    card_front: str
    card_back: str

class FlashcardDeck(BaseModel):
    cards: list[Flashcard]
    total_cards: int
    source_filename: str
