package kata;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;

class StringCalculatorTest {

    private final StringCalculator calculator = new StringCalculator();

    @Test
    void emptyStringIsZero() {
        assertEquals(0, calculator.add(""));
    }

    @ParameterizedTest(name = "add(\"{0}\") = {1}")
    @CsvSource(delimiter = '|', value = {
            "1|1",
            "0|0",
            "1,2|3",
            "1,2,3,4|10",
            "12,30|42",
    })
    void addsCommaSeparatedNumbers(String input, int expected) {
        assertEquals(expected, calculator.add(input));
    }

    @Test
    void newlinesAreSeparators() {
        assertEquals(6, calculator.add("1\n2,3"));
    }

    @Test
    void customSingleCharacterDelimiter() {
        assertEquals(3, calculator.add("//;\n1;2"));
    }

    @Test
    void customDelimiterStillAcceptsCommasAndNewlines() {
        assertEquals(10, calculator.add("//;\n1;2,3\n4"));
    }

    @Test
    void spaceAsCustomDelimiter() {
        assertEquals(3, calculator.add("// \n1 2"));
    }

    @Test
    void negativeNumberIsRejected() {
        IllegalArgumentException e = assertThrows(IllegalArgumentException.class, () -> calculator.add("1,-2"));
        assertEquals("negatives not allowed: -2", e.getMessage());
    }

    @Test
    void everyNegativeIsListed() {
        IllegalArgumentException e = assertThrows(IllegalArgumentException.class, () -> calculator.add("-1,2,-3"));
        assertEquals("negatives not allowed: -1, -3", e.getMessage());
    }

    @Test
    void zeroIsNotNegative() {
        assertEquals(2, calculator.add("0,2"));
    }

    @Test
    void numbersAboveOneThousandAreIgnored() {
        assertEquals(2, calculator.add("2,1001"));
    }

    @Test
    void oneThousandIsKept() {
        assertEquals(1002, calculator.add("2,1000"));
    }

    @Test
    void delimiterOfAnyLength() {
        assertEquals(3, calculator.add("//[***]\n1***2"));
    }

    @Test
    void multipleDelimiters() {
        assertEquals(6, calculator.add("//[*][%]\n1*2%3"));
    }

    @Test
    void multipleLongDelimiters() {
        assertEquals(6, calculator.add("//[**][%%]\n1**2%%3"));
    }

    @Test
    void longDelimiterIsMatchedAsAWholeNotCharacterByCharacter() {
        assertEquals(24, calculator.add("//[a1]\n21a13"));
    }
}
