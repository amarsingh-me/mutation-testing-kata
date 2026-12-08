package kata;

import static org.junit.jupiter.api.Assertions.assertEquals;

import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;

class OrderCalculatorTest {

    private static final double DELTA = 1e-9;

    @ParameterizedTest(name = "orderTotal({0}, {1}, {2}) = {3}")
    @CsvSource({
            // small orders pay 5 shipping
            "1,   1.0,  standard, 6.0",
            // a discounted total of exactly 50 still pays shipping
            "10,  5.0,  standard, 55.0",
            // above 50 ships free
            "51,  1.0,  standard, 51.0",
            // 99 items: no bulk discount
            "99,  1.0,  standard, 99.0",
            // 100 items: 10% off
            "100, 1.0,  standard, 90.0",
            // gold: 5% off
            "10,  10.0, gold,     95.0",
            // gold small order: discount applies before shipping is decided
            "1,   1.0,  gold,     5.95",
            // both discounts stack
            "100, 1.0,  gold,     85.5",
    })
    void computesTheOrderTotal(int quantity, double unitPrice, String tier, double expected) {
        assertEquals(expected, new OrderCalculator().orderTotal(quantity, unitPrice, tier), DELTA);
    }
}
