package kata;

import static org.junit.jupiter.api.Assertions.assertNotNull;

import org.junit.jupiter.api.Test;

class PasswordValidatorTest {

    @Test
    void canBeCreated() {
        assertNotNull(new PasswordValidator());
    }
}
