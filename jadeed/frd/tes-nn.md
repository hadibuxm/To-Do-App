# Feature Requirements Document
## Feature: Simple Calculator

---

## Feature Requirements

**1. Basic Arithmetic Operations**

The calculator performs addition, subtraction, multiplication, and division on two numeric operands entered by the user.

Acceptance Criteria:
- Given two valid numeric inputs and an operator (+, -, *, /), the calculator returns the correct result.
- Addition: 2 + 3 returns 5.
- Subtraction: 10 - 4 returns 6.
- Multiplication: 3 * 4 returns 12.
- Division: 10 / 2 returns 5.
- Division by zero returns an error message: "Cannot divide by zero."

**2. Input Entry**

The user enters numbers and selects an operator via an on-screen interface.

Acceptance Criteria:
- The display shows the current input value as the user types.
- The user can enter decimal numbers (e.g. 3.14).
- Pressing a second operator after a first clears the pending operator and adopts the new one without calculating an intermediate result.
- A clear (C) button resets all state: display shows "0", both operands are cleared, and no operator is active.

**3. Result Display**

The result of the calculation is shown on the display when the user triggers evaluation.

Acceptance Criteria:
- Pressing "=" computes and displays the result.
- If the result is a whole number, it is displayed without a decimal point (e.g. 6, not 6.0).
- If the result is a decimal, it is displayed to a maximum of 10 significant digits.
- After a result is displayed, entering a new number starts a fresh calculation.

**4. Error Handling**

Acceptance Criteria:
- Non-numeric input is not accepted; the display does not update for invalid key presses.
- If an operation produces a value outside the representable numeric range, the display shows "Error."

---

## Data & Entities

**Calculator State**

| Field | Type | Constraints |
|---|---|---|
| currentInput | string | Represents the number currently being typed; defaults to "0" |
| previousInput | string | Stores the first operand after an operator is selected; nullable |
| operator | string (enum) | One of: "+", "-", "*", "/"; nullable |
| resultDisplayed | boolean | True when the display is showing a computed result |

No persistent storage is required. All state is in-memory for the duration of the session.

---

## Dependencies

- None. This is a self-contained frontend feature with no external systems, APIs, or backend services required.

---

## Out of Scope

- Scientific or advanced functions (square root, exponentiation, trigonometry, etc.).
- History or log of past calculations.
- Keyboard input support.
- Multi-operand chained calculations beyond two operands.
- Theming or customisation options.
- Accessibility (screen reader) support.
- Persistent state across sessions.