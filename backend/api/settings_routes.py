from fastapi import APIRouter

from models.schemas import SettingsUpdate

from services.settings_service import (
    get_all_settings,
    update_settings
)

router = APIRouter(
    prefix="/settings",
    tags=["settings"]
)


@router.get("/")
def get_settings():

    return get_all_settings()


@router.put("/update")
def save_settings(
    settings: SettingsUpdate
):

    # Only update provided fields
    update_data = {
        k: v
        for k, v in settings.model_dump().items()
        if v is not None
    }

    updated = update_settings(update_data)

    return {
        "message": "Settings updated successfully",
        "settings": updated
    }
