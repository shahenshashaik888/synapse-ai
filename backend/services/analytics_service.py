import json

from repositories.analytics_repo import (
    AnalyticsRepository
)


def log_event(
    event_type: str,
    score: float = None,
    metadata: dict = None
):

    repo = AnalyticsRepository()

    meta_str = (
        json.dumps(metadata)
        if metadata
        else None
    )

    repo.log_event(
        event_type,
        score,
        meta_str
    )

    repo.close()


def get_analytics_overview():

    repo = AnalyticsRepository()

    ats_history = repo.get_history_by_event(
        "career_report"
    )

    job_history = repo.get_history_by_event(
        "job_match"
    )

    interview_history = repo.get_history_by_event(
        "interview_eval"
    )

    repo.close()

    return {
        "ats_history": [
            {
                "date": row[0].split(" ")[0],
                "score": row[1]
            }
            for row in ats_history
        ],

        "job_history": [
            {
                "date": row[0].split(" ")[0],
                "score": row[1]
            }
            for row in job_history
        ],

        "interview_history": [
            {
                "date": row[0].split(" ")[0],
                "score": row[1]
            }
            for row in interview_history
        ]
    }
