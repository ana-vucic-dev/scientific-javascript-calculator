# 🖩 Scientific JavaScript Calculator

A responsive, keyboard-friendly, accessible scientific calculator in **vanilla JavaScript**, featuring a **custom expression parser**, **state-machine-validated input**, and a **fully tested mathematical evaluation engine** — built without `eval()` or external libraries.

It supports advanced mathematical functions (trigonometry, factorial, roots, logarithms, etc.), implicit multiplication, full keyboard shortcuts, and a dynamic layout across screen sizes. Expressions are evaluated through a complete parsing pipeline: **tokenization** ➝ **RPN conversion** ➝ **RPN evaluation**.

![Calculator Demo](assets/demo/calculator.png)

<div align="center">

![JavaScript](https://img.shields.io/badge/javascript-yellow?style=for-the-badge) ![HTML](https://img.shields.io/badge/html-orange?style=for-the-badge) ![CSS3](https://img.shields.io/badge/css-rebeccapurple?style=for-the-badge) ![GitHub License](https://img.shields.io/github/license/ana-vucic-dev/scientific-javascript-calculator?style=for-the-badge)

![Tests](https://img.shields.io/badge/tests-210%20passing-brightgreen?style=for-the-badge) ![Coverage](https://img.shields.io/badge/coverage-high-success?style=for-the-badge)

</div>

## ⫶☰ Table of Contents

- [Demo](#-demo)
- [Features](#-features)
- [Tech Highlights](#tech-highlights)
- [Evaluation Pipeline Architecture](#evaluation-pipeline-architecture)
- [Design Decisions](#-design-decisions)
- [Testing](#-testing)
- [Running the Project Locally](#-running-the-project-locally)
- [Project Structure](#-project-structure)
- [Project Status](#-project-status)

## 📷 Demo

[![GitHub Pages](https://img.shields.io/badge/live%20demo-online?style=for-the-badge&logo=github%20pages&logoSize=auto&labelColor=gray)](https://ana-vucic-dev.github.io/scientific-javascript-calculator/)

### ⌨ Keyboard-First UX, Modes & Error Handling

![Animated Calculator Demo](assets/demo/calculator.gif)

## ✨ Features

### 🧮 Calculator Functionality

- Arithmetic operations: `+`, `-`, `×`, `÷`

- Constants: `π` and `e`

- Trigonometric functions: `sin`, `cos`, `tan`

- Inverse trigonometric functions: `asin`, `acos`, `atan`

- `Deg` / `Rad` mode with a live indicator and real-time recalculation

- Logarithms: `log`, `ln`

- Inverse logarithms: `10^`, `e^`

- Factorial: `!`

- Factorization of positive integers (button-only feature)

- Reciprocal, powers, roots, percentage

- Modulo operation

- Implicit multiplication detection

- Parentheses auto-handling

> [!NOTE]
> Factorial and exponentiation follow standard calculator precedence rules, including unary minus binding.

### ⌨️ Keyboard & Accessibility

- Fully keyboard-operable interface

- Mnemonic keyboard shortcuts (documented in-app)

- Accessible _Keyboard Shortcuts_ modal dialog with focus-trapping

- Logical focus order with optional arrow-key navigation

- Live regions with clear, user-friendly messaging

> [!TIP]
> Hover over any button in the UI to see a tooltip showing its assigned key(s).

### 📱 Responsive Design

- Layout changes from:
  - **column (mobile)**

  - to **row (desktop)**

- Scientific and standard keypads adapt automatically

### 🌗 Custom Dark Theme

- Light and dark color schemes

- `☀️` / `🌙` mode toggle

- Persistent theme based on system settings or user preferences

<a id="tech-highlights"></a>

## 🛠️ Tech Highlights

This project demonstrates modular JavaScript architecture, custom parsing algorithms, state-driven input validation, and test-driven development.

### 🧠 **Custom Expression Parser**

The calculator evaluates expressions through a multi-step pipeline:

- Tokenization

- Unary-minus normalization

- Shunting-Yard algorithm ➝ RPN conversion

- Stack-based RPN evaluation

### 🔢 **Input State Machine Validation**

Calculator input is governed by a transition matrix that prevents invalid token sequences (e.g., consecutive operators, empty parentheses, or malformed function chains).

Enforcing correctness at the input level guarantees valid expressions before parsing, simplifying the parser and preventing entire classes of runtime errors.

### ✅ **Test-Driven Reliability**

- Extensive unit, integration, and regression testing

### 🧱 **Clean ES6 Modular Architecture**

- No globals

- Single-responsibility modules

- UI logic cleanly separated from the mathematical engine

<a id="evaluation-pipeline-architecture"></a>

## ⚙️ Evaluation Pipeline Architecture

The diagram below shows how user input flows through the calculator — from validation to final evaluation.

![Calculator Architecture Diagram](assets/images/architecture.svg 'Calculator expression evaluation pipeline')

<sub>High-level evaluation pipeline showing clear separation between the UI, parsing, and mathematical core.</sub>

> 🔍 [View full-resolution diagram](assets/images/architecture-full-size.svg)

## 🧩 Design Decisions

### 🚫 Why no `eval()`

Using `eval()` is unsafe and opaque for non-trivial expression evaluation.  
A custom parsing pipeline ensures:

- Predictable behavior

- Complete control over operator precedence

- Easier testing and extensibility

### ⛓️ Why split math into `math-core` and `math`

- `math-core` contains **pure mathematical functions** (e.g., factorial, square root, logarithms, factorization), completely isolated from UI, state, and user-facing concerns.

- `math` acts as the orchestration layer, handling angle mode (Deg/Rad), domain validation, and UX-level error messaging.

This separation enables:

- Deterministic testing

- Potential reuse in other contexts (CLI, API, etc.)

### 💡 Why property-based testing for mathematical functions

Example-based tests verify correctness at known points.  
Property-based tests verify **mathematical invariants**, such as:

- Periodicity

- Symmetry (odd/even functions)

- Output bounds

- Recursive relationships (e.g., factorial)

They catch bugs that example tests miss, particularly in mathematical functions with constrained or unstable domains.

### ☑️ Why automatic input correction instead of throwing errors

The calculator prioritizes **user experience and recoverability over interruption**:

- Invalid expressions are prevented at the input level (state-machine validation).

- Parentheses are auto-closed.

- Implicit multiplication is inserted automatically.

- Incomplete expressions are not evaluated; instead, a **contextual feedback message** is shown while preserving the input so users can correct mistakes without losing context.

- Domain validation issues (e.g., division by zero or invalid inverse trigonometric inputs) are surfaced as **clear, user-readable result messages**, retaining the original expression.

## 🧪 Testing

This project uses **Vitest** for unit and integration testing and **fast-check** for property-based testing.

### 🧬 Test Types

- **Unit tests**
  - Mathematical functions

  - Parser utilities

  - Input transition rules

- **Property-based tests**
  - Mathematical invariants and identities

- **Golden tests**
  - Regression protection for complex expressions

- **Integration tests**
  - Complete expression pipeline (tokenization ➝ parsing ➝ evaluation)

✅ **Implicit multiplication** is validated at two levels:

- Unit tests ensure correct detection of multiplication boundaries.

- Integration tests verify that input normalization behaves correctly when building expressions step by step — mirroring actual user input.

## 🚀 Running the Project Locally

1. Clone the repository:

```bash
git clone https://github.com/ana-vucic-dev/scientific-javascript-calculator.git
```

2. Open `index.html` in your browser.

   No frameworks, no build steps, no bundler, no dependencies — the project is **100% vanilla JS**.

### 🔬 Running Tests in Watch Mode

```bash
npm test
```

### ⚗️ Running All Tests Once

```bash
npm run test:run
```

### 📊 Running Tests With Coverage

```bash
npm run test:coverage
```

Coverage reports are generated in `/coverage/index.html`.

## 📂 Project Structure

Below is a high-level overview of the project's folder structure. It is organized by responsibility, with source files grouped by runtime role and tests mirroring the source structure.

```text
/
├── index.html
├── styles.css
├── src/
│   ├── main.js               # App bootstrap
│   ├── constants.js          # Operators, functions, constants
│   ├── transitions.js        # Input state machine + normalization
│   ├── parser.js             # Expression evaluation pipeline
│   ├── math-core.js          # Pure mathematical functions
│   ├── math.js               # UI orchestration
│   ├── handlers.js           # UI event handlers
│   ├── display.js            # Result rendering
│   ├── shortcuts.js          # Keyboard shortcuts
│   ├── shortcuts-modal.js    # Modal dialog handler
│   ├── navigation.js         # Arrow-key navigation
│   └── theme.js              # Theme management (light/dark mode)
├── tests/
│   ├── math/
│   │   ├── factorial.test.js
│   │   ├── prime-factors.test.js
│   │   ├── square-root.test.js
│   │   ├── logarithm.test.js
│   │   ├── natural-logarithm.test.js
│   │   ├── power.test.js
│   │   ├── sine.test.js
│   │   ├── cosine.test.js
│   │   ├── tangent.test.js
│   │   ├── arcsine.test.js
│   │   ├── arccosine.test.js
│   │   └── arctangent.test.js
│   ├── transitions/
│   │   ├── transitions.test.js             # Input transition rules
│   ├── parser/
│   │   ├── parser.test.js                  # Tokenizer → RPN conversion
│   │   └── parser.golden.test.js           # Real-world expressions
│   ├── integration/
│   │   ├── append.integration.test.js      # Input normalization
│   │   └── calculator.integration.test.js  # Complete expression pipeline
│   ├── helpers/
│   │   └── evaluate-expression.js          # Test-only parsing helper
├── assets/
│   ├── demo/
│   ├── favicon/
│   └── images/
├── .gitignore
├── package.json
├── vitest.config.js
├── README.md
└── LICENSE
```

## 🔒 Project Status

This project is considered **feature-complete** and is maintained as a personal portfolio piece. While bug reports are welcome, I am not actively accepting feature contributions at this time.

## ⭐ Like This Project?

**⬆️ Star the repo**

Thanks for checking out this calculator! 😊
