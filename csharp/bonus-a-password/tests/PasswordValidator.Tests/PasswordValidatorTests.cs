namespace Kata.Tests;

public class PasswordValidatorTests
{
    [Fact]
    public void CanBeCreated()
    {
        Assert.NotNull(new PasswordValidator());
    }
}
