# Facilitator material

**Keep this branch private.** Push `main`, `level-3-mutation` and `bonus` to the participants' remote, never `facilitator`.

| File | Use |
|---|---|
| `RUN_SHEET.md` | timings, flags, scoring, unlock commands |
| `RULE_CARDS.md` | String Calculator and Password Validator rules, one printable card per rule |
| `ANSWERS.md` | coverage liar survivors per language and the tests that kill them |
| `server/` | progress server: reveals String Calculator rules 1–7 one at a time and shows you each pair's progress |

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

## Run the progress server

The server hands out String Calculator rules 1–7 instead of paper cards. A pair registers with an ID it picks and sees Rule 1. To unlock the next rule it pastes the hash of its latest commit (`git log -1 --format=%h`). A hash is accepted once, by one pair. Password Validator cards stay on paper.

Node 22+, no `npm install` needed:

```bash
cd facilitator/server && npm start
```

- The server prints the addresses to share with participants (`http://<your-laptop-ip>:4000/`) and the dashboard link with its token. Keep the dashboard link to yourself.
- The dashboard shows each pair's language, whether it is online, its current card and the commit it gave for each card, so you can check them against its `git log`. **Unlock next** skips a card without a hash; **Relock** undoes the latest unlock, so the pair can send that hash again (useful after a typo).
- Progress is written to `facilitator/server/data/progress.json` after every change. If the server stops, run `npm start` again and it carries on where it was, with the same token. Delete that file to start a fresh session.
- Optional settings: `PORT` (default 4000), `FACILITATOR_TOKEN` (overrides the stored token), `DATA_FILE` (where progress is saved).
- Tests: `npm test`.
