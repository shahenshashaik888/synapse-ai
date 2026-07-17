from fastapi import APIRouter

from pydantic import BaseModel

from services.answer_evaluator import (
    evaluate_answer
)

from services.analytics_service import (
    log_event
)

router = APIRouter()


class AnswerRequest(BaseModel):
    answer: str


@router.post("/evaluate-answer")
async def evaluate_user_answer(
    request: AnswerRequest
):

    result = evaluate_answer(
        request.answer
    )

    log_event(
        "interview_eval",
        score=result.get("score", 0)
    )

    return {
        "message": "Answer evaluated successfully",
        "result": result
    }
