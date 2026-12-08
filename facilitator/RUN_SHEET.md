# Run sheet

## Before the session

- Push `main`, `level-3-mutation` and `bonus` to the remote the participants clone. **Never push `facilitator`** there.
- Print `RULE_CARDS.md` and cut it into cards, or run the progress server (`cd facilitator/server && npm start`, see `facilitator/README.md`) to hand out String Calculator rules 1–7 on screen.
- Have a scoreboard ready (whiteboard or shared sheet): one row per pair, one column per scoring line below.
- Check your demo: on `facilitator`, run the mutation tool on the bonus B coverage liar in your demo language (see `facilitator/README.md`).

## Unlock commands

Participants run these from the repository root when you announce a stage.

| Stage | Command |
|---|---|
| Start | `git clone <repo-url>` then `git checkout main` |
| Mutant hunt (stage 3) | `git fetch && git merge origin/level-3-mutation` |
| Level 2 bonus | `git fetch && git merge origin/bonus` |

## Timings

| Time | Block | What happens | Flag to award |
|---|---|---|---|
| 2:00–2:15 | Briefing | Pairs, languages, red/green commit rules. **Live demo:** an `isAdult(age) { return age >= 18 }` function with tests for 10 and 30. Change `>=` to `>`: the tests stay green and the mutant survives. Add a test for 18 and it dies. | |
| 2:15–2:25 | Base camp | Clone, install, run the sample test. | **Flag 1:** tests run green |
| 2:25–3:10 | TDD the String Calculator | Hand out rule cards 1 to 7 one at a time. Check the git log for a `red:` commit before each `green:`. | **Flag:** rules 1–6 pass, with a red commit before each green |
| 3:10–3:20 | Break | | |
| 3:20–3:45 | Mutant hunt | Unlock `level-3-mutation`. Pairs read `MUTATION.md`, run the tool, kill survivors or argue them equivalent. | **Flag:** mutation score of 80% or higher |
| 3:45–4:15 | Saboteur swap | Pairs swap seats with another pair in the same language. **15 min:** plant up to 3 bugs in the other pair's production code that keep all their tests green; note each bug down. Swap back. **15 min:** the owners write tests to find and kill the planted bugs. Then reveal the notes. | |
| 4:15–4:40 | Level 2 | Unlock `bonus`. Each pair picks Bonus A (Password Validator, rule cards on request) or Bonus B (Coverage Liar). | Bonus A or B done |
| 4:40–5:00 | Debrief | Discussion prompts: which survivors surprised you? What did the saboteurs exploit? What did 100% line coverage mean in Bonus B? | |

## Scoring

| Item | Points |
|---|---|
| Flag 1: tests run green | 5 |
| Each of rules 1–6 done test-first (red commit before green) | 10 each |
| Rule 7 | 15 |
| Mutation score 80% or higher | 20 |
| Every survivor killed or argued equivalent | +20 |
| Saboteur swap: each planted bug the owners' tests miss | 10 to the saboteurs |
| Saboteur swap: each planted bug the owners kill | 15 to the owners |
| Changing or deleting a test just to make it pass | −10 |
| Bonus A (Password Validator rules 1–5, test-first) | 20 |
| Bonus B (Coverage Liar at 100% or every survivor argued equivalent, `orderTotal` untouched) | 30 |

**Checking test-first:** `git log --oneline` should alternate `red:` and `green:`. To check that a red commit really was red, check it out and run the tests.

**Checking Bonus B:** this command must print nothing, which means the production code is unchanged:

```bash
git diff origin/bonus -- java/bonus-b-coverage-liar/src/main python/bonus-b-coverage-liar/src \
  csharp/bonus-b-coverage-liar/src node/bonus-b-coverage-liar/src
```
