BENEFIT_RULES = {
    "grocery_pos": ("Grocery Cashback", 0.05),
    "grocery_net": ("Online Grocery Cashback", 0.05),
    "gas_transport": ("Fuel Cashback", 0.03),
    "shopping_pos": ("Shopping Rewards", 0.02),
    "shopping_net": ("Online Shopping Rewards", 0.03),
    "food_dining": ("Dining Cashback", 0.10),
    "travel": ("Travel Benefits", 0.05),
    "entertainment": ("Entertainment Offer", 0.04),
    "health_fitness": ("Health & Wellness Offer", 0.03),
    "personal_care": ("Personal Care Offer", 0.02),
    "kids_pets": ("Family Benefits", 0.02),
    "home": ("Home Improvement Offer", 0.02),
    "misc_pos": ("General Rewards", 0.01),
    "misc_net": ("General Rewards", 0.01)
}
def calculate_benefit(category, amount):
    """
    Calculate the benefit applicable to a transaction.
    """

    benefit_name, benefit_rate = BENEFIT_RULES.get(
        category,
        ("No Benefit", 0)
    )

    eligible_value = round(amount * benefit_rate, 2)

    return benefit_name, benefit_rate, eligible_value