package kata;

public class OrderCalculator {

    public double orderTotal(int quantity, double unitPrice, String tier) {
        double total = quantity * unitPrice;
        if (quantity >= 100) {
            total = total * 0.90;
        }
        if ("gold".equals(tier)) {
            total = total * 0.95;
        }
        double shipping = total > 50 ? 0 : 5;
        return total + shipping;
    }
}
