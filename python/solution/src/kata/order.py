def order_total(quantity: int, unit_price: float, tier: str) -> float:
    total = quantity * unit_price
    if quantity >= 100:
        total = total * 0.90
    if tier == "gold":
        total = total * 0.95
    shipping = 0 if total > 50 else 5
    return total + shipping
