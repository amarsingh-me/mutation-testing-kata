from kata.password_validator import PasswordValidator


def test_can_be_created_and_validate_returns_a_bool():
    assert isinstance(PasswordValidator().validate(""), bool)
