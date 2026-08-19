def generate_nudge(priority, unclaimed_benefit):
    """
    Generate a simple customer action recommendation.
    """

    if priority == "HIGH":
        return (
            f"You have ₹{unclaimed_benefit:,.2f} in unused benefits. "
            "Consider using your available benefits before they go unused."
        )

    elif priority == "MEDIUM":
        return (
            f"You have ₹{unclaimed_benefit:,.2f} in unused benefits. "
            "Check your available card benefits and use them when applicable."
        )

    else:
        return (
            f"You have ₹{unclaimed_benefit:,.2f} in unused benefits. "
            "Keep track of your available benefits."
        )