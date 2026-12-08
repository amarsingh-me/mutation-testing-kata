package kata;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;

public class StringCalculator {

    private static final int MAX_VALUE = 1000;

    public int add(String numbers) {
        if (numbers.isEmpty()) {
            return 0;
        }
        List<String> delimiters = new ArrayList<>(List.of("\n"));
        String body = numbers;
        if (numbers.startsWith("//")) {
            int newline = numbers.indexOf('\n');
            delimiters.addAll(parseDelimiters(numbers.substring(2, newline)));
            body = numbers.substring(newline + 1);
        }
        for (String delimiter : delimiters) {
            body = body.replace(delimiter, ",");
        }
        List<Integer> values = Arrays.stream(body.split(",")).map(Integer::parseInt).toList();
        List<Integer> negatives = values.stream().filter(n -> n < 0).toList();
        if (!negatives.isEmpty()) {
            throw new IllegalArgumentException("negatives not allowed: "
                    + negatives.stream().map(String::valueOf).collect(Collectors.joining(", ")));
        }
        return values.stream().filter(n -> n <= MAX_VALUE).mapToInt(Integer::intValue).sum();
    }

    private static List<String> parseDelimiters(String header) {
        if (header.startsWith("[")) {
            return List.of(header.substring(1, header.length() - 1).split("\\]\\["));
        }
        return List.of(header);
    }
}
