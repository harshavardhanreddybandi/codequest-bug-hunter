# CodeQuest: Bug Hunter

**Live Demo:** https://harshavardhanreddybandi.github.io/codequest-bug-hunter/

An interactive, frontend-only debugging platform built with vanilla HTML, CSS, and JavaScript. Diagnose real Python and Java errors across five categories with instant inline diff feedback, smart hints, streaks, achievement badges, and local score persistence.

## Features

- **Difficulty Selection:** Choose **Beginner** (`30s`/bug), **Intermediate** (`25s`/bug), or **Advanced** (`20s`/bug).
- **Language Filtering:** Practice **Python**, **Java**, or **Mixed** challenges (30 verified bugs across all 5 categories).
- **Smart Hint System:** Reveal a focused clue per question (shortcut: `H`) without giving away the answer.
- **Error Categories:** `Syntax Errors`, `Logical Errors`, `Runtime Errors`, `Variable Errors`, and `Loop Errors`.
- **Instant Feedback & Diff View:** Highlights the exact buggy line, explains the root cause, displays the `-` / `+` corrected snippet, locks choices after one click, and updates your score (`+10 pts` per correct answer) and streak counter.
- **Achievements & Persistence:** Track **First Bug Fixed**, **Perfect Debugger**, **Python Explorer**, and **Java Specialist**, plus per-mode best scores saved in `localStorage`.
- **Review Answers Dashboard:** Expand or collapse all questions at the end of a run to inspect the original code, your selection, the correct answer, explanation, and fix.
- **Keyboard Shortcuts:** `A`–`D` or `1`–`4` to answer, `H` for hint, `Enter` for next question.

## Project Structure

- `index.html` — Welcome, Game Workspace, and Results Dashboard markup
- `styles.css` — Midnight Neon design system with responsive desktop and mobile layouts
- `questions.js` — 30 verified Python & Java questions and safe single-pass syntax highlighter
- `app.js` — Game engine, timer, hints, achievements, review builder, and `localStorage` persistence

## Run Locally

Open `index.html` directly in any modern browser, or serve it locally:

```bash
python -m http.server 8765
```

Then visit `http://127.0.0.1:8765`.
