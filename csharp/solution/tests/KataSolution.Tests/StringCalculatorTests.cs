namespace Kata.Tests;

public class StringCalculatorTests
{
    private readonly StringCalculator _calculator = new();

    [Theory]
    [InlineData("", 0)]
    [InlineData("1", 1)]
    [InlineData("0", 0)]
    [InlineData("1,2", 3)]
    [InlineData("1,2,3,4", 10)]
    [InlineData("12,30", 42)]
    [InlineData("1\n2,3", 6)]
    [InlineData("//;\n1;2", 3)]
    [InlineData("//;\n1;2,3\n4", 10)]
    [InlineData("// \n1 2", 3)]
    [InlineData("0,2", 2)]
    [InlineData("2,1001", 2)]
    [InlineData("2,1000", 1002)]
    [InlineData("//[***]\n1***2", 3)]
    [InlineData("//[*][%]\n1*2%3", 6)]
    [InlineData("//[**][%%]\n1**2%%3", 6)]
    [InlineData("//[a1]\n21a13", 24)] // a long delimiter is matched as a whole
    public void Add(string numbers, int expected)
    {
        Assert.Equal(expected, _calculator.Add(numbers));
    }

    [Fact]
    public void NegativeNumberIsRejected()
    {
        var e = Assert.Throws<ArgumentException>(() => _calculator.Add("1,-2"));
        Assert.Equal("negatives not allowed: -2", e.Message);
    }

    [Fact]
    public void EveryNegativeIsListed()
    {
        var e = Assert.Throws<ArgumentException>(() => _calculator.Add("-1,2,-3"));
        Assert.Equal("negatives not allowed: -1, -3", e.Message);
    }
}
