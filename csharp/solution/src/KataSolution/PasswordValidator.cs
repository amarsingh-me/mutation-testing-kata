namespace Kata;

public record ValidationResult(bool Valid, IReadOnlyList<string> Errors);

public class PasswordValidator
{
    public ValidationResult Validate(string password) => Check(password, minLength: 8, minSpecial: 1);

    public ValidationResult ValidateAdmin(string password) => Check(password, minLength: 12, minSpecial: 2);

    private static ValidationResult Check(string password, int minLength, int minSpecial)
    {
        var errors = new List<string>();
        if (password.Length < minLength)
        {
            errors.Add($"password must be at least {minLength} characters");
        }

        if (password.Count(char.IsDigit) < 2)
        {
            errors.Add("password must contain at least 2 digits");
        }

        if (!password.Any(char.IsUpper))
        {
            errors.Add("password must contain at least one capital letter");
        }

        if (password.Count(c => !char.IsLetterOrDigit(c)) < minSpecial)
        {
            errors.Add(minSpecial == 1
                ? "password must contain at least one special character"
                : $"password must contain at least {minSpecial} special characters");
        }

        return new ValidationResult(errors.Count == 0, errors);
    }
}
