import pytest

from kata.order import order_total


@pytest.mark.parametrize(
    "quantity, unit_price, tier, expected",
    [
        (1, 1.0, "standard", 6.0),  # small orders pay 5 shipping
        (10, 5.0, "standard", 55.0),  # exactly 50 still pays shipping
        (51, 1.0, "standard", 51.0),  # above 50 ships free
        (99, 1.0, "standard", 99.0),  # no bulk discount below 100
        (100, 1.0, "standard", 90.0),  # 10% off at 100
        (10, 10.0, "gold", 95.0),  # gold: 5% off
        (1, 1.0, "gold", 5.95),  # gold discount applies before shipping
        (100, 1.0, "gold", 85.5),  # both discounts stack
    ],
)
def test_order_total(quantity, unit_price, tier, expected):
    assert order_total(quantity, unit_price, tier) == pytest.approx(expected)
