from fastapi import (
    APIRouter,
    UploadFile,
    File,
    Form
)

from pypdf import PdfReader

from services.job_matcher import (
    match_resume_to_job
)

from services.analytics_service import (
    log_event
)

router = APIRouter()


@router.post("/match-job")
async def match_resume_job(
    file: UploadFile = File(...),
    job_description: str = Form(...)
):

    pdf = PdfReader(file.file)

    full_text = ""

    for page in pdf.pages:

        text = page.extract_text()

        if text:
            full_text += text + "\n"

    result = match_resume_to_job(
        full_text,
        job_description
    )

    score_str = result.get("match_score", "0%")

    score_num = (
        float(score_str.replace("%", ""))
        if "%" in score_str
        else 0.0
    )

    log_event(
        "job_match",
        score=score_num,
        metadata={
            "job": job_description[:50]
        }
    )

    return {
        "message": "Job match analysis complete",
        "result": result
    }
