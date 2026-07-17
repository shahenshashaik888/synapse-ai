def generate_interview_questions(resume_text):

    resume_lower = resume_text.lower()

    technical_questions = []
    hr_questions = []
    project_questions = []

    # Technical Questions
    if "python" in resume_lower:
        technical_questions.append(
            "Explain Python decorators."
        )

    if "sql" in resume_lower:
        technical_questions.append(
            "Explain SQL joins with examples."
        )

    if "fastapi" in resume_lower:
        technical_questions.append(
            "Why did you choose FastAPI?"
        )

    if "machine learning" in resume_lower:
        technical_questions.append(
            "Explain overfitting in machine learning."
        )

    # HR Questions
    hr_questions.extend([
        "Tell me about yourself.",
        "What are your strengths?",
        "Why should we hire you?",
        "Describe a challenging situation you faced."
    ])

    # Project Questions
    if "project" in resume_lower:
        project_questions.append(
            "Explain your most challenging project."
        )

        project_questions.append(
            "What technologies did you use in your projects?"
        )

    return {
        "technical_questions": technical_questions,
        "hr_questions": hr_questions,
        "project_questions": project_questions
    }