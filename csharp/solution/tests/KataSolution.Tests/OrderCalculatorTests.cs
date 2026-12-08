using System.Globalization;

namespace Kata.Tests;

public class OrderCalculatorTests
{
    [Theory]
    [InlineData(1, "1.0", "standard", "6.0")] // small orders pay 5 shipping
    [InlineData(10, "5.0", "standard", "55.0")] // exactly 50 still pays shipping
    [InlineData(51, "1.0", "standard", "51.0")] // above 50 ships free
    [InlineData(99, "1.0", "standard", "99.0")] // no bulk discount below 100
    [InlineData(100, "1.0", "standard", "90.0")] // 10% off at 100
    [InlineData(10, "10.0", "gold", "95.0")] // gold: 5% off
    [InlineData(1, "1.0", "gold", "5.95")] // gold discount applies before shipping
    [InlineData(100, "1.0", "gold", "85.5")] // both discounts stack
    public void ComputesTheOrderTotal(int quantity, string unitPrice, string tier, string expected)
    {
        var total = new OrderCalculator().OrderTotal(quantity, Parse(unitPrice), tier);
        Assert.Equal(Parse(expected), total);
    }

    private static decimal Parse(string value) => decimal.Parse(value, CultureInfo.InvariantCulture);
}
