from fastapi import (
    APIRouter,
    UploadFile,
    File
)

from pypdf import PdfReader

from services.resume_analyzer import (
    analyze_resume_text
)

router = APIRouter()


@router.post("/analyze-resume")
async def analyze_uploaded_resume(
    file: UploadFile = File(...)
):

    pdf = PdfReader(file.file)

    full_text = ""

    for page in pdf.pages:

        text = page.extract_text()

        if text:
            full_text += text + "\n"

    analysis = analyze_resume_text(
        full_text
    )

    return {
        "message": "Resume analyzed successfully",
        "analysis": analysis
    }
