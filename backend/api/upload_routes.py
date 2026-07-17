from fastapi import APIRouter, UploadFile, File, HTTPException
import tempfile
import os

from rag.embedder import generate_embedding
from rag.vector_store import store_embedding
from rag.chunker import chunk_text

from services.pdf_parser import extract_text_from_pdf

from core.config import config
from core.logger import logger


router = APIRouter(
    prefix="/upload-resume",
    tags=["upload"]
)


@router.post("/")
async def upload_resume(file: UploadFile = File(...)):

    if not file.filename:
        raise HTTPException(
            status_code=400,
            detail="No file selected"
        )

    ext = file.filename.split(".")[-1].lower()

    if ext not in config.ALLOWED_EXTENSIONS:
        logger.warning(f"Invalid file extension attempt: {ext}")

        raise HTTPException(
            status_code=400,
            detail="Invalid file type. Only PDF and DOCX are supported."
        )

    # Validate file size
    contents = await file.read()

    if len(contents) > config.MAX_UPLOAD_SIZE:
        logger.warning(f"File size exceeded: {len(contents)} bytes")

        raise HTTPException(
            status_code=413,
            detail="File too large. Maximum size is 10MB."
        )

    # Create secure temp file
    fd, temp_path = tempfile.mkstemp(suffix=f".{ext}")

    try:

        with os.fdopen(fd, "wb") as tmp:
            tmp.write(contents)

        # Extract text
        if ext == "pdf":
            text = extract_text_from_pdf(temp_path)

        else:
            text = "DOCX parsing not implemented yet."

    except Exception as e:

        logger.error(f"Error parsing uploaded file: {str(e)}")

        raise HTTPException(
            status_code=500,
            detail="Failed to process file."
        )

    finally:

        if os.path.exists(temp_path):
            os.remove(temp_path)

    # Chunk text
    chunks = chunk_text(text)

    stored_count = 0

    # Generate embeddings and store
    for chunk in chunks:

        chunk = chunk.strip()

        if len(chunk) > 20:

            embedding = generate_embedding(chunk)

            store_embedding(chunk, embedding)

            stored_count += 1

    logger.info(f"Stored {stored_count} resume chunks successfully")

    return {
        "message": "Resume processed successfully",
        "chunks_stored": stored_count
    }
