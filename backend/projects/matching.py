def skill_set(text):
    return {s.strip().lower() for s in (text or "").split(",") if s.strip()}

def match_skills(project, user):
    profile = getattr(user, "profile", None)
    required = skill_set(project.skills)
    have = skill_set(profile.skills if profile else "")
    matched = required & have
    return {
        "percent": round(len(matched) * 100 / len(required)) if required else 0,
        "matched": sorted(matched),
        "missing": sorted(required - have),
    }