from fastapi import APIRouter, UploadFile, File

from pypdf import PdfReader

from services.interview_generator import (
    generate_interview_questions
)

router = APIRouter()


@router.post("/generate-interview")
async def generate_interview(
    file: UploadFile = File(...)
):

    # Read PDF
    pdf = PdfReader(file.file)

    full_text = ""

    # Extract text
    for page in pdf.pages:

        text = page.extract_text()

        if text:
            full_text += text + "\n"

    # Generate questions
    questions = generate_interview_questions(
        full_text
    )

    return {
        "message": "Interview questions generated",
        "questions": questions
    }
