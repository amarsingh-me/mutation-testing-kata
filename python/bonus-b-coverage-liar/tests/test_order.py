from kata.order import order_total


# These tests reach 100% line coverage. Do they actually test anything?
def test_big_gold_order_has_a_total():
    assert order_total(100, 1.0, "gold") > 0


def test_small_standard_order_has_a_total():
    assert order_total(1, 1.0, "standard") > 0
