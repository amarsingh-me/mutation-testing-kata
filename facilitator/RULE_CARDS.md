# Rule cards

Print this file and cut along the horizontal rules. Hand out one card at a time, only to pairs that have committed a green for the previous card.

---

## String Calculator: Rule 1

**`add` takes up to two numbers, separated by a comma, and returns their sum.**

An empty string returns 0.

| Input | Output |
|---|---|
| `add("")` | `0` |
| `add("1")` | `1` |
| `add("1,2")` | `3` |

---

## String Calculator: Rule 2

**`add` handles any amount of numbers.**

| Input | Output |
|---|---|
| `add("1,2,3,4")` | `10` |

---

## String Calculator: Rule 3

**Newlines are also separators, alongside commas.**

| Input | Output |
|---|---|
| `add("1\n2,3")` | `6` |

---

## String Calculator: Rule 4

**An optional first line sets a custom delimiter: `//<delimiter>\n<numbers>`.**

| Input | Output |
|---|---|
| `add("//;\n1;2")` | `3` |

---

## String Calculator: Rule 5

**Negative numbers throw an exception. The message lists every negative number, not just the first.**

| Input | Output |
|---|---|
| `add("1,-2")` | throws `negatives not allowed: -2` |
| `add("-1,2,-3")` | throws `negatives not allowed: -1, -3` |

---

## String Calculator: Rule 6

**Numbers bigger than 1000 are ignored. 1000 itself still counts.**

| Input | Output |
|---|---|
| `add("2,1001")` | `2` |
| `add("2,1000")` | `1002` |

---

## String Calculator: Rule 7 (stretch)

**Delimiters can be any length, written in square brackets. There can be several delimiters, each in its own brackets.**

| Input | Output |
|---|---|
| `add("//[***]\n1***2")` | `3` |
| `add("//[*][%]\n1*2%3")` | `6` |

---

## Password Validator: Rule 1

**`validate(password)` returns whether the password is valid, plus a list of error messages. A password needs at least 8 characters.**

| Input | Output |
|---|---|
| `"Abcd12!"` (7 characters) | invalid: `password must be at least 8 characters` |
| `"Abcde12!"` (8 characters) | valid, no errors |

---

## Password Validator: Rule 2

**The password must contain at least 2 digits.**

| Input | Output |
|---|---|
| `"Abcdefg1!"` | invalid: `password must contain at least 2 digits` |
| `"Abcdef12!"` | valid |

---

## Password Validator: Rule 3

**The password must contain at least one capital letter.**

| Input | Output |
|---|---|
| `"abcdef12!"` | invalid: `password must contain at least one capital letter` |
| `"Abcdef12!"` | valid |

---

## Password Validator: Rule 4

**The password must contain at least one special character (anything that is not a letter or a digit).**

| Input | Output |
|---|---|
| `"Abcdefg12"` | invalid: `password must contain at least one special character` |
| `"Abcdefg12!"` | valid |

---

## Password Validator: Rule 5

**Return every failing reason, not just the first one, in the order of the rules.**

| Input | Output |
|---|---|
| `"abc"` | invalid, 4 errors: at least 8 characters, at least 2 digits, one capital letter, one special character |

---

## Password Validator: Rule 6 (stretch)

**Admin passwords (`validateAdmin`) need at least 12 characters and at least 2 special characters. All the other rules still apply.**

| Input | Output |
|---|---|
| `"Abcdef12!?x"` (11 characters) | invalid: `password must be at least 12 characters` |
| `"Abcdefgh12!x"` (1 special) | invalid: `password must contain at least 2 special characters` |
| `"Abcdefg12!?x"` | valid |
