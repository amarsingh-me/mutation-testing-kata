namespace Kata;

public class StringCalculator
{
    private const int MaxValue = 1000;

    public int Add(string numbers)
    {
        if (numbers.Length == 0)
        {
            return 0;
        }

        var delimiters = new List<string> { "\n" };
        var body = numbers;
        if (numbers.StartsWith("//", StringComparison.Ordinal))
        {
            var newline = numbers.IndexOf('\n');
            delimiters.AddRange(ParseDelimiters(numbers.Substring(2, newline - 2)));
            body = numbers.Substring(newline + 1);
        }

        foreach (var delimiter in delimiters)
        {
            body = body.Replace(delimiter, ",");
        }

        var values = body.Split(',').Select(int.Parse).ToList();
        var negatives = values.Where(n => n < 0).ToList();
        if (negatives.Count > 0)
        {
            throw new ArgumentException("negatives not allowed: " + string.Join(", ", negatives));
        }

        return values.Where(n => n <= MaxValue).Sum();
    }

    private static string[] ParseDelimiters(string header)
    {
        if (header.StartsWith('['))
        {
            return header[1..^1].Split("][");
        }

        return [header];
    }
}
