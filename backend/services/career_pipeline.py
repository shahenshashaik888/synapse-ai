from services.resume_analyzer import (
    analyze_resume_text
)

from services.interview_generator import (
    generate_interview_questions
)

from services.job_matcher import (
    match_resume_to_job
)


def generate_career_report(resume_text):

    # Resume Analysis
    analysis = analyze_resume_text(
        resume_text
    )

    # Interview Questions
    interview_questions = (
        generate_interview_questions(
            resume_text
        )
    )

    # ATS Score
    ats_score = calculate_ats_score(
        analysis
    )

    # Recommendations
    recommendations = (
        generate_recommendations(
            analysis
        )
    )

    return {
        "analysis": analysis,
        "ats_score": ats_score,
        "recommendations": recommendations,
        "interview_questions": interview_questions
    }


def calculate_ats_score(analysis):

    score = 50

    skills = analysis.get("skills", [])

    if len(skills) >= 5:
        score += 20

    if analysis.get("projects"):
        score += 15

    if analysis.get("certifications"):
        score += 15

    return min(score, 100)


def generate_recommendations(analysis):

    recommendations = []

    skills = [
        skill.lower()
        for skill in analysis.get("skills", [])
    ]

    if not any("docker" in s for s in skills):

        recommendations.append(
            "Learn Docker for deployment and DevOps."
        )

    if not any("cloud" in s for s in skills):

        recommendations.append(
            "Learn cloud technologies like AWS."
        )

    if len(
        analysis.get("projects", [])
    ) < 2:

        recommendations.append(
            "Add more real-world projects."
        )

    return recommendations
