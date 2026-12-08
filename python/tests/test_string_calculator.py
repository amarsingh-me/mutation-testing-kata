from kata.string_calculator import StringCalculator


def test_can_be_created_and_add_returns_an_int():
    assert isinstance(StringCalculator().add(""), int)
