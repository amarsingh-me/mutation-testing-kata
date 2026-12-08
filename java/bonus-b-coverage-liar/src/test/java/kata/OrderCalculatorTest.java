package kata;

import static org.junit.jupiter.api.Assertions.assertTrue;

import org.junit.jupiter.api.Test;

// These tests reach 100% line coverage. Do they actually test anything?
class OrderCalculatorTest {

    @Test
    void bigGoldOrderHasATotal() {
        assertTrue(new OrderCalculator().orderTotal(100, 1.0, "gold") > 0);
    }

    @Test
    void smallStandardOrderHasATotal() {
        assertTrue(new OrderCalculator().orderTotal(1, 1.0, "standard") > 0);
    }
}
