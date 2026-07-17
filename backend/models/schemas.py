from pydantic import BaseModel
from typing import Optional

class SettingsUpdate(BaseModel):
    profileName: Optional[str] = None
    careerGoal: Optional[str] = None
    preferredTech: Optional[str] = None
    aiStrictness: Optional[str] = None
    theme: Optional[str] = None
    emailNotifications: Optional[str] = None
