# Answers: Bonus B, the Coverage Liar

```text
total = quantity * unitPrice
if quantity >= 100:  total = total * 0.90
if tier == "gold":   total = total * 0.95
shipping = 0 if total > 50 else 5
return total + shipping
```

The weak suite calls `orderTotal(100, 1, "gold")` and `orderTotal(1, 1, "standard")` and only asserts the result is `> 0`. That gives 100% line coverage (and 100% branch coverage in TypeScript), yet almost every mutant survives.

## The killing tests

Every survivor below is killed by one of these eight cases. They are the reference test suite in each `solution/` folder. None of the mutants is equivalent.

| Id | Call | Expected | Why it is there |
|---|---|---|---|
| **A** | `orderTotal(1, 1, "standard")` | `6` | small order pays shipping 5 |
| **B** | `orderTotal(10, 5, "standard")` | `55` | total exactly 50 still pays shipping (`>` boundary); also `quantity / unitPrice` = 2 ≠ 50 |
| **C** | `orderTotal(51, 1, "standard")` | `51` | just above 50 ships free |
| **D** | `orderTotal(99, 1, "standard")` | `99` | 99 gets no bulk discount (`>=` boundary, lower side) |
| **E** | `orderTotal(100, 1, "standard")` | `90` | exactly 100 gets 10% off (`>=` boundary) |
| **F** | `orderTotal(10, 10, "gold")` | `95` | gold gets 5% off; non-bulk so the gold discount is isolated |
| **G** | `orderTotal(1, 1, "gold")` | `5.95` | gold discount applies before shipping is decided |
| **H** | `orderTotal(100, 1, "gold")` | `85.5` | both discounts stack |

Compare doubles with a tolerance (`assertEquals(expected, actual, 1e-9)`, `pytest.approx`, `toBeCloseTo`). C# uses `decimal`, so it compares exactly.

## Java (PIT 1.30.2): 10 mutants, 2 killed, 8 survive (20%)

Line numbers are from `java/bonus-b-coverage-liar/src/main/java/kata/OrderCalculator.java`.

| Line | Mutant | Killed by |
|---|---|---|
| 6 | `quantity * unitPrice` → `quantity / unitPrice` | B |
| 7 | `quantity >= 100` → `quantity > 100` (conditional boundary) | E |
| 7 | `quantity >= 100` negated → `quantity < 100` | A or E |
| 8 | `total * 0.90` → `total / 0.90` | E |
| 10 | `"gold".equals(tier)` negated | A or F |
| 11 | `total * 0.95` → `total / 0.95` | F |
| 13 | `total > 50` → `total >= 50` (conditional boundary) | B |
| 13 | `total > 50` negated → `total <= 50` | A or C |

Already killed by the weak suite: `total + shipping` → `total - shipping` (1 − 5 < 0) and `return 0.0`.

## Python (mutmut 3.10.0): 21 mutants, 5 killed, 16 survive (24%)

| mutmut id | Mutant | Killed by |
|---|---|---|
| 2 | `quantity * unit_price` → `quantity / unit_price` | B |
| 3 | `quantity >= 100` → `quantity > 100` | E |
| 4 | `quantity >= 100` → `quantity >= 101` | E |
| 6 | `total * 0.90` → `total / 0.90` | E |
| 7 | `total * 0.90` → `total * 1.9` | E |
| 8 | `tier == "gold"` → `tier != "gold"` | A or F |
| 9 | `"gold"` → `"XXgoldXX"` | F |
| 10 | `"gold"` → `"GOLD"` | F |
| 12 | `total * 0.95` → `total / 0.95` | F |
| 13 | `total * 0.95` → `total * 1.95` | F |
| 15 | `0 if total > 50 else 5` → `0 if (total > 50) and False else 5` (always pays shipping) | C |
| 16 | `… or True …` (always free shipping) | A |
| 17 | `0 if …` → `1 if …` (free shipping costs 1) | C |
| 18 | `total > 50` → `total >= 50` | B |
| 19 | `total > 50` → `total > 51` | C |
| 20 | `else 5` → `else 6` | A |

The 5 killed by the weak suite are the three `total = None` assignments and `shipping = None` (each raises a `TypeError`), plus `total + shipping` → `total - shipping` (1 − 5 < 0).

## TypeScript (StrykerJS 10.1.1): 19 mutants, 2 killed, 17 survive (10.5%)

| Mutator | Mutant | Killed by |
|---|---|---|
| ArithmeticOperator | `quantity * unitPrice` → `quantity / unitPrice` | B |
| ConditionalExpression | `if (quantity >= 100)` → `if (true)` | A |
| ConditionalExpression | `if (quantity >= 100)` → `if (false)` | E |
| EqualityOperator | `quantity >= 100` → `quantity > 100` | E |
| EqualityOperator | `quantity >= 100` → `quantity < 100` | A or E |
| BlockStatement | bulk-discount block emptied | E |
| ArithmeticOperator | `total * 0.9` → `total / 0.9` | E |
| ConditionalExpression | `if (tier === "gold")` → `if (true)` | A |
| ConditionalExpression | `if (tier === "gold")` → `if (false)` | F |
| EqualityOperator | `tier === "gold"` → `tier !== "gold"` | A or F |
| StringLiteral | `"gold"` → `""` | F |
| BlockStatement | gold-discount block emptied | F |
| ArithmeticOperator | `total * 0.95` → `total / 0.95` | F |
| ConditionalExpression | `total > 50 ? 0 : 5` → `true ? 0 : 5` | A |
| ConditionalExpression | `total > 50 ? 0 : 5` → `false ? 0 : 5` | C |
| EqualityOperator | `total > 50` → `total >= 50` | B |
| EqualityOperator | `total > 50` → `total <= 50` | A or C |

Already killed: `total + shipping` → `total - shipping` and the emptied function body.

## C# (Stryker.NET 5.2.0): expected survivors (not verified)

C# was not run while this repo was being prepared, because no .NET SDK was available. Run `dotnet stryker` in `csharp/bonus-b-coverage-liar/tests/CoverageLiar.Tests` to confirm. Based on Stryker.NET's mutators, expect the same pattern as TypeScript:

| Mutant | Killed by |
|---|---|
| `quantity * unitPrice` → `/` | B |
| `quantity >= 100` → `>` / `<` | E / A |
| `total * 0.90m` → `/` | E |
| `tier == "gold"` → `!=` | A or F |
| `"gold"` → `""` | F |
| `total * 0.95m` → `/` | F |
| `total > 50` → `>=` / `<=` | B / A |
| either `if` block removed (block statement) | E / F |
| `total > 50 ? 0 : 5` with the condition replaced by `true` / `false` (if your Stryker.NET version mutates it) | A / C |

`total + shipping` → `-` is killed by the weak suite. The cases A to H kill everything listed. The reference suite is `csharp/solution/tests/KataSolution.Tests/OrderCalculatorTests.cs`.

## Reference solutions: mutation scores

| Language | Tests | Mutation score |
|---|---|---|
| Java (PIT) | 38 | 40/40 = 100% |
| Python (mutmut) | 39 | 113/113 = 100% |
| TypeScript (StrykerJS) | 38 | 124/124 = 100% |
| C# (Stryker.NET) | 38 | not run (no .NET SDK when this was built); the suite mirrors the other three |

Surviving mutants found and fixed while writing the solutions are worth showing at the debrief:

- **Python:** `delimiters = [",", "\n"]` → `["XX,XX", "\n"]` survived because replacing `","` with `","` does nothing. The `","` entry was dead code, so it was removed. The mutation tool found redundant production code.
- **Python:** `split("\n", 1)` → `split(None, 1)` survived because no test used whitespace as a custom delimiter. Killed by `add("// \n1 2") == 3`.
- **TypeScript:** seven survivors around custom delimiter parsing (`body = numbers`, `indexOf("")`, `slice(1, +1)`…). Each mutant turned a token into `NaN`, and `filter(n => n <= 1000)` silently dropped `NaN`, so the sum still came out right. Fixed by writing the cap as `n > MAX ? sum : sum + n`, which lets `NaN` propagate.
- **TypeScript:** `split("][")` → `split("")` turns `[**][%%]` into single-character delimiters, which gives the same answer for every "normal" input. Killed by `add("//[a1]\n21a13") == 24`: the whole delimiter `a1` must be removed, not every `1`.
- **TypeScript:** `c >= "0"` → `c > "0"` and `c <= "9"` → `c < "9"` survived until a test password contained the digits 0 and 9 (`"Abcdefg09!"`).
