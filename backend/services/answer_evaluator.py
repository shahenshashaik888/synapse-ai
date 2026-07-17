def evaluate_answer(answer):

    answer_lower = answer.lower()

    score = 0

    feedback = []

    # Length check
    if len(answer.split()) > 20:
        score += 30
    else:
        feedback.append(
            "Answer is too short."
        )

    # Technical keywords
    keywords = [
        "python",
        "sql",
        "api",
        "database",
        "algorithm",
        "fastapi",
        "machine learning"
    ]

    keyword_count = 0

    for keyword in keywords:

        if keyword in answer_lower:
            keyword_count += 1

    score += keyword_count * 10

    # Communication
    if "." in answer:
        score += 20
    else:
        feedback.append(
            "Use clearer sentence structure."
        )

    # Final suggestions
    if score >= 70:
        feedback.append(
            "Strong answer."
        )

    elif score >= 40:
        feedback.append(
            "Decent answer but can improve."
        )

    else:
        feedback.append(
            "Needs improvement."
        )

    return {
        "score": score,
        "feedback": feedback
    }