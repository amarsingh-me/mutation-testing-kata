# String Calculator: Python

## Prerequisites

- Python 3.10 or later

## Install dependencies

```bash
cd python
python3 -m venv .venv
source .venv/bin/activate        # Windows: .venv\Scripts\activate
pip install -e ".[dev]"
```

## Run all tests

```bash
pytest
```

## Run a single test

```bash
pytest tests/test_string_calculator.py::test_can_be_created_and_add_returns_an_int
```
