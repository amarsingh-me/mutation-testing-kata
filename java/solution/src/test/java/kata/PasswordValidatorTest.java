package kata;

import static org.junit.jupiter.api.Assertions.assertEquals;

import java.util.List;
import org.junit.jupiter.api.Test;

class PasswordValidatorTest {

    private final PasswordValidator validator = new PasswordValidator();

    private static ValidationResult ok() {
        return new ValidationResult(true, List.of());
    }

    private static ValidationResult fail(String... errors) {
        return new ValidationResult(false, List.of(errors));
    }

    @Test
    void validPasswordHasNoErrors() {
        assertEquals(ok(), validator.validate("Abcdef12!"));
    }

    @Test
    void sevenCharactersIsTooShort() {
        assertEquals(fail("password must be at least 8 characters"), validator.validate("Abcd12!"));
    }

    @Test
    void eightCharactersIsLongEnough() {
        assertEquals(ok(), validator.validate("Abcde12!"));
    }

    @Test
    void zeroAndNineAreDigits() {
        assertEquals(ok(), validator.validate("Abcdefg09!"));
    }

    @Test
    void oneDigitIsNotEnough() {
        assertEquals(fail("password must contain at least 2 digits"), validator.validate("Abcdefg1!"));
    }

    @Test
    void capitalLetterIsRequired() {
        assertEquals(fail("password must contain at least one capital letter"), validator.validate("abcdef12!"));
    }

    @Test
    void specialCharacterIsRequired() {
        assertEquals(fail("password must contain at least one special character"), validator.validate("Abcdefg12"));
    }

    @Test
    void everyFailingReasonIsReturned() {
        assertEquals(fail(
                "password must be at least 8 characters",
                "password must contain at least 2 digits",
                "password must contain at least one capital letter",
                "password must contain at least one special character"), validator.validate("abc"));
    }

    @Test
    void adminPasswordWithTwelveCharactersAndTwoSpecialsIsValid() {
        assertEquals(ok(), validator.validateAdmin("Abcdefg12!?x"));
    }

    @Test
    void adminPasswordWithElevenCharactersIsTooShort() {
        assertEquals(fail("password must be at least 12 characters"), validator.validateAdmin("Abcdef12!?x"));
    }

    @Test
    void adminPasswordNeedsTwoSpecialCharacters() {
        assertEquals(fail("password must contain at least 2 special characters"), validator.validateAdmin("Abcdefgh12!x"));
    }
}
