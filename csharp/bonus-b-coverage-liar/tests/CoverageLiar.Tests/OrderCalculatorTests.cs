namespace Kata.Tests;

// These tests reach 100% line coverage. Do they actually test anything?
public class OrderCalculatorTests
{
    [Fact]
    public void BigGoldOrderHasATotal()
    {
        Assert.True(new OrderCalculator().OrderTotal(100, 1.0m, "gold") > 0);
    }

    [Fact]
    public void SmallStandardOrderHasATotal()
    {
        Assert.True(new OrderCalculator().OrderTotal(1, 1.0m, "standard") > 0);
    }
}
