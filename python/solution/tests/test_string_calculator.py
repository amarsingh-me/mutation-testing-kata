import pytest

from kata.string_calculator import StringCalculator


@pytest.fixture
def calc():
    return StringCalculator()


@pytest.mark.parametrize(
    "numbers, expected",
    [
        ("", 0),
        ("1", 1),
        ("0", 0),
        ("1,2", 3),
        ("1,2,3,4", 10),
        ("12,30", 42),
        ("1\n2,3", 6),
        ("//;\n1;2", 3),
        ("//;\n1;2,3\n4", 10),
        ("// \n1 2", 3),
        ("0,2", 2),
        ("2,1001", 2),
        ("2,1000", 1002),
        ("//[***]\n1***2", 3),
        ("//[*][%]\n1*2%3", 6),
        ("//[**][%%]\n1**2%%3", 6),
        ("//[a1]\n21a13", 24),  # a long delimiter is matched as a whole
    ],
)
def test_add(calc, numbers, expected):
    assert calc.add(numbers) == expected


def test_negative_is_rejected(calc):
    with pytest.raises(ValueError) as error:
        calc.add("1,-2")
    assert str(error.value) == "negatives not allowed: -2"


def test_every_negative_is_listed(calc):
    with pytest.raises(ValueError) as error:
        calc.add("-1,2,-3")
    assert str(error.value) == "negatives not allowed: -1, -3"
