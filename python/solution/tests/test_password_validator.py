import pytest

from kata.password_validator import PasswordValidator, ValidationResult

LENGTH_8 = "password must be at least 8 characters"
LENGTH_12 = "password must be at least 12 characters"
DIGITS = "password must contain at least 2 digits"
CAPITAL = "password must contain at least one capital letter"
SPECIAL = "password must contain at least one special character"
SPECIAL_2 = "password must contain at least 2 special characters"


def ok():
    return ValidationResult(valid=True, errors=[])


def fail(*errors):
    return ValidationResult(valid=False, errors=list(errors))


@pytest.mark.parametrize(
    "password, expected",
    [
        ("Abcdef12!", ok()),
        ("Abcd12!", fail(LENGTH_8)),
        ("Abcde12!", ok()),
        ("Abcdefg09!", ok()),
        ("Abcdefg1!", fail(DIGITS)),
        ("abcdef12!", fail(CAPITAL)),
        ("Abcdefg12", fail(SPECIAL)),
        ("abc", fail(LENGTH_8, DIGITS, CAPITAL, SPECIAL)),
    ],
)
def test_validate(password, expected):
    assert PasswordValidator().validate(password) == expected


@pytest.mark.parametrize(
    "password, expected",
    [
        ("Abcdefg12!?x", ok()),
        ("Abcdef12!?x", fail(LENGTH_12)),
        ("Abcdefgh12!x", fail(SPECIAL_2)),
    ],
)
def test_validate_admin(password, expected):
    assert PasswordValidator().validate_admin(password) == expected


def test_default_result_has_no_errors():
    assert ValidationResult(valid=True).errors == []
