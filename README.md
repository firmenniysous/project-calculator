# Calculator

An interactive calculator built with HTML, CSS, and JavaScript. This project was created as part of [The Odin Project](https://www.theodinproject.com/) Foundations course to practice JavaScript fundamentals, DOM manipulation, and problem-solving.

## Live Demo

[View Live Demo](https://firmenniysous.github.io/project-calculator/)

## Features

- Perform basic arithmetic operations: addition, subtraction, multiplication, and division.
- Work with positive and negative numbers.
- Support decimal numbers.
- Continue performing calculations after displaying a result.
- Automatically calculate the pending operation when a different operator is selected.
- Handle consecutive operator presses.
- Repeat the last calculation by pressing the equals button multiple times.
- Use the first operand as the second operand when no second operand is provided.
- Delete the last entered digit.
- Clear all calculations using the Clear (`C`) button.
- Automatically insert a leading zero when entering a decimal number, displaying `0.` instead of `.`.
- Display an `ERROR` message when attempting to divide by zero and disable further input until the calculator is reset.
- Provides visual feedback by changing the background color of buttons on hover.

### Keyboard Support

- Perform calculations using your keyboard without clicking the on-screen buttons.
- Use number keys (`0–9`) to enter numbers.
- Use arithmetic operators (`+`, `-`, `*`, `/`) to perform calculations.
- Press `Enter` or `=` to get the result.
- Press `Backspace` to delete the last digit.
- Press `Escape` or `C` to clear the display.
- Use `.` or `,` to enter decimal numbers.

## Examples

### Repeated Equals

The calculator remembers the last operation and its second operand.

```text
5 + 3 = 8
      = 11
      = 14
```

If no second operand is entered, the calculator uses the first number as both operands.

```text
5 + = 10
    = 15
    = 20
```

### Consecutive Operations

The calculator evaluates the pending operation when a new operator is selected.

```text
6 + 2 - 
```

The display shows `8` before the subtraction operation is performed.

### Error Handling

Division by zero displays an `ERROR` message. All calculator buttons become inactive except the Clear (`C`) button, which resets the calculator.

### Automatic Leading Zero

When the decimal point is pressed before entering any digits, the calculator automatically inserts a leading zero.

```text
Press .  →  0.
Press 5  →  0.5
```

## Built With

- **HTML5** – Structure and layout.
- **CSS3** – Styling and visual design.
- **JavaScript** – Calculator logic, event handling, and DOM manipulation.

## What I Learned

Building this project helped me develop a deeper understanding of:

- DOM manipulation and event handling.
- Managing application state.
- Writing reusable JavaScript functions.
- Implementing arithmetic operations.
- Handling edge cases and unexpected user interactions.
- Managing sequential calculations and repeated operations.
- Debugging and solving problems independently.

## Getting Started

To run this project locally:

1. Clone the repository:

   ```bash
   git clone git@github.com:firmenniysous/project-calculator.git
   ```

2. Navigate to the project directory:

   ```bash
   cd project-calculator
   ```

3. Open `index.html` in your browser.

## Acknowledgments

- [The Odin Project](https://www.theodinproject.com/) – For the project inspiration and learning resources.

---

*Built as part of my journey to becoming a web developer.*