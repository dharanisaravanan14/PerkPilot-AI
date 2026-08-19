def calculate_unclaimed_benefit(eligible_benefit, benefit_used):
    """
    Calculate the unused portion of an eligible benefit.
    """

    unclaimed = eligible_benefit - benefit_used

    return round(max(unclaimed, 0), 2)