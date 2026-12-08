MAX_VALUE = 1000


def _parse_delimiters(header: str) -> list[str]:
    if header.startswith("["):
        return header[1:-1].split("][")
    return [header]


class StringCalculator:
    def add(self, numbers: str) -> int:
        if not numbers:
            return 0
        delimiters = ["\n"]
        body = numbers
        if numbers.startswith("//"):
            header, body = numbers[2:].split("\n", 1)
            delimiters += _parse_delimiters(header)
        for delimiter in delimiters:
            body = body.replace(delimiter, ",")
        values = [int(n) for n in body.split(",")]
        negatives = [n for n in values if n < 0]
        if negatives:
            raise ValueError("negatives not allowed: " + ", ".join(str(n) for n in negatives))
        return sum(n for n in values if n <= MAX_VALUE)
