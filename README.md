# Three-Question Quiz

EdBytes Full Stack Development Internship — **Milestone 4: A Three-Question Quiz** (`TASK-FSD-03`, revision `beginner-20261028`).

A clean, responsive quiz application built with vanilla HTML, CSS, and JavaScript using the supplied starter pack. It presents the three supplied questions one at a time, enforces one answer per question, displays immediate `Correct` / `Incorrect` feedback, automatically advances after answering, displays the final score out of `3`, and includes a **Restart Quiz** button.

## Technologies Used

- **HTML5** — semantic structure (`main`, `header`, `section`, accessible `role="status"` / `aria-live="polite"` feedback region)
- **CSS3** — custom properties, Flexbox layout, accessible focus outlines, responsive mobile media query
- **JavaScript (ES6+)** — vanilla DOM manipulation using `textContent` (no `innerHTML`), event handling, state tracking, and `setTimeout` auto-advance management

No external frameworks or libraries are used.

## Features

- Reads all three questions and choices directly from the supplied `questions` array without modifying them.
- Displays one question and its three answer buttons at a time with a clear `Question X of 3` indicator.
- Allows only one answer selection per question by disabling all choice buttons and guarding with an `answered` flag.
- Checks the selected answer against the correct index and displays clear `Correct!` or `Incorrect. The correct answer is ...` feedback with color-coded highlights.
- Automatically moves to the next question (or final result screen after question 3) after `1.2s`, while keeping the **Next** / **Show Score** button working to skip waiting (and blocking advance if no answer is selected yet).
- Displays the final score out of `3` only after all three questions are answered.
- Provides a **Restart Quiz** button that resets the question index, score, answered state, and UI cleanly back to Question 1.
- Responsive card layout tested on both desktop (`1280x800`) and mobile (`375x667`) viewports.

## Project Structure

```text
three-question-quiz/
├── index.html      # Semantic page markup and quiz/result sections
├── style.css       # Responsive styling and feedback states
├── app.js          # Quiz state, question array, scoring, auto-advance, and restart logic
├── LICENSE.txt     # Original EdBytes CC0 1.0 starter-pack license
├── .gitignore      # Excludes OS and temporary files
└── README.md       # Project documentation and test results
```

## EdBytes Pass Checklist

- [x] Read the provided question array.
- [x] Show one question and its answer buttons.
- [x] Count each question only once and show correct/incorrect text.
- [x] Show the score out of three after the final answer.

## How to Run Locally

1. Clone or download this repository:
   ```bash
   git clone https://github.com/Keerthana3107-ai/three-question-quiz.git
   cd three-question-quiz
   ```
2. Open `index.html` directly in any modern web browser, **or** serve the folder locally:
   ```bash
   python -m http.server 8000
   ```
   Then visit `http://localhost:8000` in your browser.

## Testing Details

The completed app was tested locally over HTTP using automated headless Google Chrome (via Chrome DevTools Protocol with Node.js `v24.19.0`). Each required scenario was exercised in the real browser DOM, along with console-error monitoring and desktop/mobile viewport overflow checks.

### Actual Test Results

| Test Case | Steps Executed | Actual Result | Status |
| --- | --- | --- | --- |
| **A. Correct-answer test** | Selected `h1`, `CSS`, and `7`, waiting for automatic advance after each question | `Correct!` shown on all 3 questions; transitioned Q1 → Q2 → Q3 → Result; displayed `Final score: 3/3` | PASS |
| **B. Mixed-answer test** | Selected `h1` (correct), `SQL` (incorrect), `7` (correct) | `Incorrect. The correct answer is CSS.` shown on Q2; displayed `Final score: 2/3` | PASS |
| **C. Duplicate-answer test** | Selected `h1` on Q1, then dispatched repeated `.click()` and `MouseEvent('click')` calls on all three buttons; completed Q2 and Q3 correctly | Buttons disabled after first click and repeated events ignored; displayed `Final score: 3/3` (not inflated) | PASS |
| **D. Final-result & guard test** | Checked `#result` and `#score` before Q1, on Q1, Q2, and Q3; clicked **Next** before selecting an answer | Score stayed hidden until Q3 was completed; **Next** blocked advancing and showed `Please select an answer first.` | PASS |
| **E. Restart test** | Clicked **Restart Quiz** after finishing, verified reset state, then answered `p`, `C++`, `5` | Returned to `Question 1 of 3` with enabled buttons and cleared score; all-wrong run displayed `Final score: 0/3` | PASS |
| **Responsive & console check** | Tested desktop (`1280x800`) and mobile (`375x667`) viewports and monitored console/page errors | No horizontal overflow (`scrollWidth=375, innerWidth=375` on mobile); `0` console errors and `0` uncaught exceptions | PASS |

## What I Learned

- **Preventing duplicate scoring with dual guards:** Disabling buttons in the DOM gives clear UI feedback, while keeping an `answered` boolean guard in JavaScript guarantees a question can never be counted twice even if events are triggered programmatically.
- **Managing timers cleanly:** When adding auto-advance with `setTimeout`, saving the timer ID and clearing it before advancing manually or restarting prevents race conditions and skipped questions.
- **Safe DOM updates:** Creating answer buttons with `document.createElement` and setting labels via `textContent` avoids unnecessary HTML string injection and keeps the code simple and readable.
