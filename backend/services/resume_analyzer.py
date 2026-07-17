def analyze_resume_text(text):

    analysis = {
        "skills": [],
        "certifications": [],
        "projects": [],
        "education": [],
        "experience": []
    }

    lines = text.split("\n")

    for line in lines:

        lower = line.lower()

        # Skills
        if any(skill in lower for skill in [
            "python",
            "java",
            "sql",
            "fastapi",
            "react",
            "machine learning",
            "ai",
            "data structures",
            "docker",
            "cloud"
        ]):
            analysis["skills"].append(line)

        # Certifications
        if "certificate" in lower or "certification" in lower:
            analysis["certifications"].append(line)

        # Projects
        if "project" in lower:
            analysis["projects"].append(line)

        # Education
        if (
            "b.tech" in lower or
            "university" in lower or
            "college" in lower
        ):
            analysis["education"].append(line)

        # Experience
        if (
            "intern" in lower or
            "experience" in lower
        ):
            analysis["experience"].append(line)

    return analysis