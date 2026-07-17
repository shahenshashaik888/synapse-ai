from fastapi import (
    APIRouter,
    UploadFile,
    File
)

from pypdf import PdfReader

from services.career_pipeline import (
    generate_career_report
)

from services.analytics_service import (
    log_event
)

router = APIRouter()


@router.post("/career-report")
async def career_report(
    file: UploadFile = File(...)
):

    pdf = PdfReader(file.file)

    resume_text = ""

    for page in pdf.pages:

        text = page.extract_text()

        if text:
            resume_text += text + "\n"

    report = generate_career_report(
        resume_text
    )

    ats_score = report.get("ats_score")

    log_event(
        "career_report",
        score=ats_score
    )

    return {
        "message": "Career report generated successfully",
        "report": report
    }
