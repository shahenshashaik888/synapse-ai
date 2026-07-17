from fastapi import APIRouter

from services.analytics_service import (
    get_analytics_overview
)

router = APIRouter(
    prefix="/analytics",
    tags=["analytics"]
)


@router.get("/overview")
def analytics_overview():

    data = get_analytics_overview()

    return {
        "message": "Analytics retrieved successfully",
        "data": data
    }
