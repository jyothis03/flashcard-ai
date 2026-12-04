import os
from fastapi import FastAPI
from contextlib import asynccontextmanager
from sqlmodel import SQLModel
from fastapi.middleware.cors import CORSMiddleware

# --- Database Imports ---
from app.core.database import engine
import app.components.flashcards.models

# --- Router Imports ---
from app.components.flashcards.router import router as flashcards_router
from app.components.jobs.router import router as jobs_router
from app.components.system.router import router as system_router
from app.core.ai import generate_flashcards_from_chunk


# --- Startup Logic ---
@asynccontextmanager
async def lifespan(app: FastAPI):
    print("Starting up... Creating database tables if they don't exist!")
    SQLModel.metadata.create_all(engine)
    yield
    print("Shutting down...")


# --- Initialize App ---
app = FastAPI(lifespan=lifespan)

# --- Register Routes ---
app.include_router(flashcards_router, prefix="/api/v1/flashcards", tags=["Flashcards"])
app.include_router(jobs_router, prefix="/api/v1/jobs", tags=["Jobs"])
app.include_router(system_router, tags=["System"])


# --- CORS Configuration ---
origins = [
    "http://localhost:3000",
    "http://localhost:5173",
    "http://127.0.0.1:3000",
    "http://127.0.0.1:5173",
]

extra_origin = os.getenv("FRONTEND_URL")
if extra_origin:
    origins.append(extra_origin)

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_origin_regex=r"https://.*\.netlify\.app",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# --- Local Testing Block ---
if __name__ == "__main__":
    test_chunk = """
    Photosynthesis is the process by which green plants and some other organisms 
    use sunlight to synthesize nutrients from carbon dioxide and water. 
    It generates oxygen as a byproduct and is the foundation of most food chains on Earth.
    Chlorophyll, the green pigment in plant leaves, is responsible for absorbing light energy.
    """
    cards = generate_flashcards_from_chunk(test_chunk)
    for card in cards:
        print(f"Q: {card.card_front}")
        print(f"A: {card.card_back}")
        print()
