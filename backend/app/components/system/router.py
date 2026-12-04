from fastapi import APIRouter, Response

router = APIRouter()


@router.api_route("/", methods=["GET", "HEAD"])
async def root():
    return {"status": "ok", "service": "flashcard-ai-api"}


@router.api_route("/health", methods=["GET", "HEAD"])
async def health_check():
    return {"status": "ok"}


@router.api_route("/ping", methods=["GET", "HEAD"])
async def ping():
    return Response(content="pong", media_type="text/plain")
