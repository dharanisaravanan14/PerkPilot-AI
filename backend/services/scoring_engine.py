def calculate_opportunity_score(
    unclaimed_benefit,
    total_spend,
    transaction_count
):
    """
    Calculate a customer opportunity score from 0 to 100.

    Higher score = greater opportunity to recover unused benefits.
    """

    benefit_score = min(unclaimed_benefit / 5000, 1) * 70
    spend_score = min(total_spend / 100000, 1) * 20
    activity_score = min(transaction_count / 200, 1) * 10

    score = benefit_score + spend_score + activity_score

    return round(score, 2)


def assign_priority(score):
    """
    Convert opportunity score into a priority level.
    """

    if score >= 70:
        return "HIGH"
    elif score >= 40:
        return "MEDIUM"
    else:
        return "LOW"