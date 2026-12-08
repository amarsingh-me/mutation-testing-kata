# String Calculator: Java

## Prerequisites

- JDK 21 or later
- No Gradle install needed: the Gradle wrapper (`gradlew`) is included

## Install dependencies

```bash
cd java
./gradlew testClasses
```

On Windows, use `gradlew.bat` instead of `./gradlew`.

## Run all tests

```bash
./gradlew test
```

## Run a single test

```bash
./gradlew test --tests 'kata.StringCalculatorTest.canBeCreated'
```
