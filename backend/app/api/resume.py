from fastapi import APIRouter
from app.core.resume import RESUME_DATA

router = APIRouter(prefix="/api/resume", tags=["resume"])

@router.get("")
async def get_resume():
    """Frontend fetches this on load. Edit resume.py, everything updates."""
    return {"data": RESUME_DATA}