# Bonus challenges

For pairs that finish early. Each language folder has two extra projects. Each project is self-contained: `cd` into it and install, test and mutate it exactly as you did for the String Calculator (see your language README and `MUTATION.md`).

Java: the Gradle wrapper lives in `java/`, so inside a bonus project run `../gradlew` instead of `./gradlew` (for example `../gradlew pitest`).

```text
<language>/bonus-a-password/        empty PasswordValidator, ready for TDD
<language>/bonus-b-coverage-liar/   finished orderTotal with a weak test suite
```

## Bonus A: Password Validator

TDD a Password Validator from scratch, with the same red/green commit rules as the main kata. The project has an empty `PasswordValidator` and one sample test.

The rules are not in the repository. Ask the facilitator, who reveals them one at a time. Change the `validate` signature as the rules require.

When you have finished, run the mutation tool and kill the survivors, as in stage 3.

## Bonus B: The Coverage Liar

`orderTotal(quantity, unitPrice, tier)` is already implemented. Its test suite reaches **100% line coverage**. Check it yourself:

| Language | Coverage command (inside `bonus-b-coverage-liar/`) | Report |
|---|---|---|
| Java | `../gradlew test` | `build/reports/jacoco/test/html/index.html` |
| Python | `pytest --cov --cov-report=term-missing` | terminal |
| C# | `dotnet test --collect:"XPlat Code Coverage"` | `tests/CoverageLiar.Tests/TestResults/<id>/coverage.cobertura.xml` |
| TypeScript | `npm run coverage` | terminal and `coverage/index.html` |

Now run the mutation tool. The mutation score is low, because the tests run every line but check almost nothing.

**Your challenge:**

- You **may not change `orderTotal`**. Tests only.
- Raise the mutation score to **100%**, or argue that every remaining survivor is equivalent (one line each).
- Read the production code to work out what it is supposed to do, then write tests that pin down that behaviour exactly.
- Same commit rules: each new test must fail against the mutant it targets before you count it.

The point to take away: 100% line coverage was never evidence that the code is tested.
