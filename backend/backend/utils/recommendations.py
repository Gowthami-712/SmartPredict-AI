def generate_recommendations(data):
    recommendations = []

    study_hours = data["study_hours"]
    attendance = data["attendance_pct"]
    assignments = data["assignment_completion"]
    sleep_hours = data["sleep_hours"]

    if study_hours < 3:
        recommendations.append(
            "Increase daily study time to at least 3–4 hours."
        )

    if attendance < 85:
        recommendations.append(
            "Try to maintain attendance above 85%."
        )

    if assignments < 90:
        recommendations.append(
            "Complete assignments on time."
        )

    if sleep_hours < 7:
        recommendations.append(
            "Maintain around 7–8 hours of healthy sleep."
        )

    if not recommendations:
        recommendations.append(
            "Great habits! Continue maintaining your current academic routine."
        )

    return recommendations