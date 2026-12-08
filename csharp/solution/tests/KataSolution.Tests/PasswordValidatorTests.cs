namespace Kata.Tests;

public class PasswordValidatorTests
{
    private const string Length8 = "password must be at least 8 characters";
    private const string Length12 = "password must be at least 12 characters";
    private const string Digits = "password must contain at least 2 digits";
    private const string Capital = "password must contain at least one capital letter";
    private const string Special = "password must contain at least one special character";
    private const string Special2 = "password must contain at least 2 special characters";

    private readonly PasswordValidator _validator = new();

    [Theory]
    [InlineData("Abcdef12!")]
    [InlineData("Abcde12!")]
    [InlineData("Abcdefg09!")]
    public void ValidPasswordHasNoErrors(string password)
    {
        var result = _validator.Validate(password);
        Assert.True(result.Valid);
        Assert.Empty(result.Errors);
    }

    [Theory]
    [InlineData("Abcd12!", new[] { Length8 })]
    [InlineData("Abcdefg1!", new[] { Digits })]
    [InlineData("abcdef12!", new[] { Capital })]
    [InlineData("Abcdefg12", new[] { Special })]
    [InlineData("abc", new[] { Length8, Digits, Capital, Special })]
    public void InvalidPasswordListsEveryReason(string password, string[] expected)
    {
        var result = _validator.Validate(password);
        Assert.False(result.Valid);
        Assert.Equal(expected, result.Errors);
    }

    [Fact]
    public void AdminPasswordWithTwelveCharactersAndTwoSpecialsIsValid()
    {
        var result = _validator.ValidateAdmin("Abcdefg12!?x");
        Assert.True(result.Valid);
        Assert.Empty(result.Errors);
    }

    [Theory]
    [InlineData("Abcdef12!?x", new[] { Length12 })]
    [InlineData("Abcdefgh12!x", new[] { Special2 })]
    public void InvalidAdminPassword(string password, string[] expected)
    {
        var result = _validator.ValidateAdmin(password);
        Assert.False(result.Valid);
        Assert.Equal(expected, result.Errors);
    }
}
