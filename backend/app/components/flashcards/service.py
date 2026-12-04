from app.components.flashcards.pdf_utils import extract_text_from_pdf, chunk_text
from app.core.ai import generate_flashcards_from_chunk
from app.components.flashcards.schemas import FlashcardDeck

def generate_deck_from_pdf(file_bytes: bytes, filename: str) -> FlashcardDeck:
    text = extract_text_from_pdf(file_bytes)
    if not text.strip():
        raise ValueError("Could not extract text. PDF may be scanned or image-based.")

    chunks = chunk_text(text)
    print(f"DEBUG: Document split into {len(chunks)} chunks.")
    
    all_cards = []

    for chunk in chunks:
        cards = generate_flashcards_from_chunk(chunk)
        all_cards.extend(cards)

    if not all_cards:
        raise ValueError("Failed to generate flashcards from this document.")

    return FlashcardDeck(
        cards=all_cards,
        total_cards=len(all_cards),
        source_filename=filename
    )
