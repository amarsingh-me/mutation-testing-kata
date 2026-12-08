package kata;

import java.util.ArrayList;
import java.util.List;
import java.util.function.IntPredicate;

public class PasswordValidator {

    public ValidationResult validate(String password) {
        return check(password, 8, 1);
    }

    public ValidationResult validateAdmin(String password) {
        return check(password, 12, 2);
    }

    private static ValidationResult check(String password, int minLength, int minSpecial) {
        List<String> errors = new ArrayList<>();
        if (password.length() < minLength) {
            errors.add("password must be at least " + minLength + " characters");
        }
        if (count(password, Character::isDigit) < 2) {
            errors.add("password must contain at least 2 digits");
        }
        if (count(password, Character::isUpperCase) < 1) {
            errors.add("password must contain at least one capital letter");
        }
        if (count(password, c -> !Character.isLetterOrDigit(c)) < minSpecial) {
            errors.add(minSpecial == 1
                    ? "password must contain at least one special character"
                    : "password must contain at least " + minSpecial + " special characters");
        }
        return new ValidationResult(errors.isEmpty(), List.copyOf(errors));
    }

    private static long count(String password, IntPredicate predicate) {
        return password.chars().filter(predicate).count();
    }
}
