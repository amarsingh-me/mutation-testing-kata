# Stage 3: Mutation testing

## What is mutation testing?

Line coverage only tells you that your tests *ran* the code, not that they would *notice* if it were wrong. A mutation tool checks that. It makes many small changes to your production code, one at a time. Each changed copy is called a **mutant**. Then it runs your tests against each mutant. If a test fails, the mutant is **killed**: your tests caught the bug. If every test still passes, the mutant **survived**: you could ship that bug without noticing.

Example:

```text
original:  return age >= 18;     // isAdult
mutant:    return age >  18;
```

If your tests only check ages 10 and 30, both versions give the same answers, so the mutant survives. A test for exactly `18` kills it.

**Mutation score** = killed mutants / all mutants. The tool is mutating only `StringCalculator`.

## Unlock this stage

```bash
git merge origin/level-3-mutation
```

Then follow the section for your language. Run each command from inside your language folder.

## Java: PIT

| | |
|---|---|
| Install | `mvn test-compile` (the `pitest-maven` plugin and `pitest-junit5-plugin` are already in `pom.xml`) |
| Run | `mvn test-compile org.pitest:pitest-maven:mutationCoverage` |
| Report | `target/pit-reports/index.html` (also `mutations.xml`) |

**How to read it:** the console prints a summary (`Generated N mutations Killed M (x%)`). In the HTML report, click `StringCalculator.java`. Lines are coloured: green means every mutant on that line was killed, red means at least one survived or had no coverage. Underneath the code, each mutant is listed with its line, the mutator that made it (for example "changed conditional boundary") and its status: `KILLED`, `SURVIVED` or `NO_COVERAGE`.

## Python: mutmut

| | |
|---|---|
| Install | `pip install -e ".[dev]"` (mutmut 3.x is in the `dev` extras; config is under `[tool.mutmut]` in `pyproject.toml`) |
| Run | `mutmut run`, then `mutmut browse` |
| Report | Results are stored in the `mutants/` folder. `mutmut results` lists the survivors and `mutmut browse` opens an interactive viewer. |

**How to read it:** while `mutmut run` works, the progress line shows counters: 🎉 killed, 🙁 survived, ⏰ timeout, 🤔 suspicious, 🫥 no tests. In `mutmut browse`, pick a mutant to see its diff against your code. `mutmut show <mutant-name>` prints the same diff in the terminal. After adding a test, run `mutmut run` again.

mutmut needs a Unix-like system. On Windows, run it inside WSL.

## C#: Stryker.NET

| | |
|---|---|
| Install | `dotnet tool restore` (from `csharp/`; the tool manifest is in `.config/dotnet-tools.json`). To set it up from scratch: `dotnet new tool-manifest` then `dotnet tool install dotnet-stryker` |
| Run | `cd tests/StringCalculator.Tests` then `dotnet stryker` (settings in `stryker-config.json`) |
| Report | `tests/StringCalculator.Tests/StrykerOutput/<timestamp>/reports/mutation-report.html` |

**How to read it:** the console prints a table with the mutation score. Open the HTML report and click `StringCalculator.cs`. Each mutant appears as a coloured dot in the code: green = killed, red = survived, orange = no coverage, grey = ignored or compile error. Click a dot to see the original and mutated code. Use the filter checkboxes at the top to show only survivors.

## TypeScript (Node): StrykerJS

| | |
|---|---|
| Install | `npm install` (`@stryker-mutator/core` and `@stryker-mutator/vitest-runner` are in `devDependencies`; config is in `stryker.config.mjs`) |
| Run | `npx stryker run` (or `npm run mutate`) |
| Report | `reports/mutation/mutation.html` |

**How to read it:** the console prints a table with the mutation score and every surviving mutant as a diff. The HTML report works the same way as the Stryker.NET one: click `stringCalculator.ts` and then a red dot to see the survivor.

## Killed, surviving and equivalent mutants

- **Killed:** at least one test failed against the mutant. Good: your tests would catch that bug.
- **Surviving:** every test passed against the mutant. A behaviour change went unnoticed, so a test is missing or an assertion is too weak.
- **Equivalent:** the mutant behaves exactly like the original for every possible input. For example, `i < 10` becomes `i != 10` in a loop that only ever counts up from 0 one at a time. No test can kill it, because nothing observable changed.
- **No coverage / timeout:** no test reached that code at all, or the mutant made the code loop forever. Timeouts count as killed.

## Stage rules

1. Run the mutation tool and list the survivors.
2. For each survivor, do one of the following:
   - **Kill it** with a new test that fails first. Your code is usually right already, so the test fails against the *mutant*: apply the mutant's change by hand, watch the new test go red, then undo the change and watch it go green. Commit with `red:` / `green:` as usual. Re-run the tool to confirm the mutant is now killed.
   - Or **argue it is equivalent**: write one line in your commit message or in a `SURVIVORS.md` in your language folder that explains why no test could ever tell the mutant apart from the original.
3. **Do not change production code** unless a new failing test requires it. Deleting code just to get rid of a mutant does not count.
4. **Target: a mutation score of 80% or higher.**
