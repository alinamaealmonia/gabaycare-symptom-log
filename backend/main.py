"""Run: python -m uvicorn backend.main:app --host 0.0.0.0 --port 8000"""
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field
from .classifier import MODEL_ID, get_categorizer

app = FastAPI(title="GabayCare MiniLM Demo API", version="0.1.0")


class NoteRequest(BaseModel):
    note: str = Field(min_length=5, max_length=1000)


@app.get("/health")
def health():
    # An HTTP response here means API is running, NOT that MiniLM is downloaded.
    return {"status": "ok", "model": MODEL_ID, "model_loaded": get_categorizer.cache_info().currsize > 0}


@app.post("/suggest")
def suggest(request: NoteRequest):
    if not request.note.strip() or len(request.note.strip()) < 5:
        raise HTTPException(status_code=422, detail="Please enter a meaningful observation")
    try:
        results = get_categorizer().suggest(request.note.strip())
    except Exception as exc:
        # Do not serve made-up predictions if model download or loading fails.
        print(f"MiniLM inference error: {exc}")
        raise HTTPException(status_code=503, detail="MiniLM is temporarily unavailable") from exc
    return {
        "model": MODEL_ID,
        "suggestions": results,
        "review_required": True,
        "notice": "Organizing aid only; not a diagnosis or severity assessment. Similarity is not probability.",
    }
