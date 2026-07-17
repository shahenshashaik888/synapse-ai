def match_resume_to_job(
    resume_text,
    job_description
):

    resume_lower = resume_text.lower()
    jd_lower = job_description.lower()

    skills = [
        "python",
        "java",
        "sql",
        "fastapi",
        "react",
        "machine learning",
        "ai",
        "data structures",
        "cloud",
        "docker"
    ]

    matched_skills = []
    missing_skills = []

    for skill in skills:

        if skill in jd_lower:

            if skill in resume_lower:
                matched_skills.append(skill)

            else:
                missing_skills.append(skill)

    total = len(matched_skills) + len(missing_skills)

    if total == 0:
        score = 0
    else:
        score = int(
            (len(matched_skills) / total) * 100
        )

    recommendations = []

    for skill in missing_skills:

        recommendations.append(
            f"Consider learning {skill}"
        )

    return {
        "match_score": f"{score}%",
        "matched_skills": matched_skills,
        "missing_skills": missing_skills,
        "recommendations": recommendations
    }