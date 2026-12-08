package kata;

import static org.junit.jupiter.api.Assertions.assertNotNull;

import org.junit.jupiter.api.Test;

class StringCalculatorTest {

    @Test
    void canBeCreated() {
        assertNotNull(new StringCalculator());
    }
}
