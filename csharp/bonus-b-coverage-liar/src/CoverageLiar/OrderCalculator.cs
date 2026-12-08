namespace Kata;

public class OrderCalculator
{
    public decimal OrderTotal(int quantity, decimal unitPrice, string tier)
    {
        decimal total = quantity * unitPrice;
        if (quantity >= 100)
        {
            total = total * 0.90m;
        }
        if (tier == "gold")
        {
            total = total * 0.95m;
        }
        decimal shipping = total > 50 ? 0 : 5;
        return total + shipping;
    }
}
