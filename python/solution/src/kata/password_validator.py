from dataclasses import dataclass, field


@dataclass(frozen=True)
class ValidationResult:
    valid: bool
    errors: list[str] = field(default_factory=list)


class PasswordValidator:
    def validate(self, password: str) -> ValidationResult:
        return _check(password, min_length=8, min_special=1)

    def validate_admin(self, password: str) -> ValidationResult:
        return _check(password, min_length=12, min_special=2)


def _check(password: str, min_length: int, min_special: int) -> ValidationResult:
    errors = []
    if len(password) < min_length:
        errors.append(f"password must be at least {min_length} characters")
    if sum(c.isdigit() for c in password) < 2:
        errors.append("password must contain at least 2 digits")
    if not any(c.isupper() for c in password):
        errors.append("password must contain at least one capital letter")
    if sum(not c.isalnum() for c in password) < min_special:
        if min_special == 1:
            errors.append("password must contain at least one special character")
        else:
            errors.append(f"password must contain at least {min_special} special characters")
    return ValidationResult(valid=not errors, errors=errors)
