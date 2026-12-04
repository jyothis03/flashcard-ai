from sqlmodel import SQLModel, Field, Relationship
from typing import Optional, List
from datetime import datetime, timezone

class Deck(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    source_filename: str
    total_cards: int
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    cards: List["FlashcardDB"] = Relationship(back_populates="deck")

class FlashcardDB(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    deck_id: Optional[int] = Field(default=None, foreign_key="deck.id")
    card_front: str
    card_back: str
    deck: Optional[Deck] = Relationship(back_populates="cards")