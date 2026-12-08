# Facilitator material

**Keep this branch private.** Push `main`, `level-3-mutation` and `bonus` to the participants' remote, never `facilitator`.

| File | Use |
|---|---|
| `RUN_SHEET.md` | timings, flags, scoring, unlock commands |
| `RULE_CARDS.md` | String Calculator and Password Validator rules, one printable card per rule |
| `ANSWERS.md` | coverage liar survivors per language and the tests that kill them |

Each language has a reference solution in `<language>/solution/`. It contains the String Calculator (rules 1–7), the Password Validator (rules 1–6), an unchanged copy of the coverage liar's `orderTotal`, and tests that reach a 100% mutation score for all three. PIT, StrykerJS and Stryker.NET are configured to fail below 100%; mutmut has no threshold, so check that `mutmut results` lists nothing.

## Run tests and mutation testing on each reference solution

From the repository root:

```bash
# Java: JDK 21+ (Gradle wrapper included in java/)
cd java/solution && ../gradlew test pitest
#   report: build/reports/pitest/index.html

# Python 3.10+
cd python/solution && python3 -m venv .venv && . .venv/bin/activate && pip install -e ".[dev]" && pytest && mutmut run && mutmut results
#   mutmut results lists survivors (none expected); mutmut browse for details

# C#: .NET 8 SDK
cd csharp/solution && dotnet tool restore && dotnet test && cd tests/KataSolution.Tests && dotnet stryker
#   report: tests/KataSolution.Tests/StrykerOutput/<timestamp>/reports/mutation-report.html

# TypeScript: Node 22.12+
cd node/solution && npm install && npm test && npx stryker run
#   report: reports/mutation/mutation.html
```

Verified while preparing this repo: Java 40/40, Python 113/113, TypeScript 124/124. C# has not been run yet (no .NET SDK was available), so run it once before the session.
