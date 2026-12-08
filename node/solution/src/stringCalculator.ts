const MAX_VALUE = 1000;

function parseDelimiters(header: string): string[] {
  if (header.startsWith("[")) {
    return header.slice(1, -1).split("][");
  }
  return [header];
}

export class StringCalculator {
  add(numbers: string): number {
    const delimiters = ["\n"];
    let body = numbers;
    if (numbers.startsWith("//")) {
      const newline = numbers.indexOf("\n");
      delimiters.push(...parseDelimiters(numbers.slice(2, newline)));
      body = numbers.slice(newline + 1);
    }
    for (const delimiter of delimiters) {
      body = body.split(delimiter).join(",");
    }
    const values = body.split(",").map(Number);
    const negatives = values.filter((n) => n < 0);
    if (negatives.length > 0) {
      throw new Error(`negatives not allowed: ${negatives.join(", ")}`);
    }
    return values.reduce((sum, n) => (n > MAX_VALUE ? sum : sum + n), 0);
  }
}
