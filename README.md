# Get Started with Google Antigravity

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla-F7DF1E?style=flat&logo=javascript&logoColor=black)
![Dependencies](https://img.shields.io/badge/Dependencies-Zero-557566?style=flat)

Hands-on lab repository based on the Google Cloud Qwiklabs lab **[Get Started with Google Antigravity](https://explore.qwiklabs.com/focuses/10158?catalog_rank=%7B%22rank%22%3A2%2C%22num_filters%22%3A0%2C%22has_search%22%3Afalse%7D&parent=catalog)**.

This repository contains the lab task summaries and **Pause & Focus**, a zero-dependency, responsive Pomodoro Timer web application with an integrated Task Tracker and Focus Insights dashboard built during the lab.

---

## Table of Contents

- [Project Structure](#project-structure)
- [Lab Tasks](#lab-tasks)
- [Pomodoro Timer (`Pause & Focus`)](#pomodoro-timer-pause--focus)
  - [Timer Modes & Pastel Themes](#timer-modes--pastel-themes)
  - [Core Features](#core-features)
  - [Keyboard Shortcuts & Accessibility](#keyboard-shortcuts--accessibility)
  - [Local Persistence](#local-persistence)
- [Tech Stack](#tech-stack)
- [Running Locally](#running-locally)
- [Author](#author)

---

## Project Structure

```text
get_started_with_google_antigravity/
├── .gitignore                      # Ignored OS, IDE, env, credential, build, and log files
├── README.md                       # Project overview and documentation
├── summary_task1.md                # Task 1 summary (Qwiklabs account & GCP project info)
└── pomodoro-timer/                 # Task 2 web application ("Pause & Focus")
    ├── index.html                  # Semantic dashboard layout (Timer, Tasks & Insights)
    ├── style.css                   # Multi-theme pastel styling and responsive grid
    ├── app.js                      # Timer logic, Web Audio chime, Task Tracker & Analytics
    └── summary_task2.md            # Task 2 summary and feature verification notes
```

---

## Lab Tasks

| Task | Summary File | Description |
| :--- | :--- | :--- |
| **Task 1** | [`summary_task1.md`](./summary_task1.md) | Recorded the active Qwiklabs student account and Google Cloud project ID. |
| **Task 2** | [`pomodoro-timer/summary_task2.md`](./pomodoro-timer/summary_task2.md) | Built and verified the **Pause & Focus** Pomodoro Timer web app (`pomodoro-timer/`), served locally on port `8000` (`http://localhost:8000/`). |

---

## Pomodoro Timer (`Pause & Focus`)

A calm, responsive productivity dashboard built purely with **HTML5, CSS3, and Vanilla JavaScript** — no frameworks, bundlers, or external runtime dependencies required.

### Timer Modes & Pastel Themes

Switching modes dynamically updates the UI palette via `data-mode` CSS custom properties:

| Mode | Duration | Theme Palette | Status Label |
| :--- | :---: | :--- | :--- |
| **Focus** | `25:00` | Soft Pastel Sage | `Stay focused` |
| **Short Break** | `05:00` | Soft Pastel Sky | `Take a breath` |
| **Long Break** | `15:00` | Soft Pastel Lavender | `Rest & recharge` |

### Core Features

- **Circular SVG Progress Timer**
  - Smooth animated progress ring (`r = 120`) synced to the countdown.
  - Start, Pause, Resume, and Reset controls with live countdown in the browser tab title (`MM:SS • Mode`).
  - Synthesized **Web Audio API** completion chime (gentle C5 major harmonic arpeggio) with zero audio file dependencies.
- **Focus Tasks (Task Tracker)**
  - Add new tasks via input field (`Enter` or `+` button, up to 120 characters).
  - Toggle completion with strikethrough styling and a live `completed / total done` badge counter.
  - Delete tasks individually or bulk-remove completed items via **Clear completed**.
- **Focus Insights (Analytics Dashboard)**
  - KPI cards for **Today's Focus** time, completed **Pomodoros**, and consecutive **Day Streak**.
  - Interactive **Past 7 Days** bar chart with hover tooltips (`Xm (N sessions)`) and weekly total calculation.
  - Built-in **Load Demo Stats / Reset to Real** toggle to preview realistic 7-day sample analytics without overwriting real user data.

### Keyboard Shortcuts & Accessibility

| Key | Action |
| :--- | :--- |
| `Space` | Start / Pause timer (disabled while typing in inputs) |
| `R` | Reset current timer |
| `Enter` / `Space` (on a task) | Toggle task completion |

Built with semantic landmarks and ARIA attributes (`role="tablist"`, `aria-selected`, `role="checkbox"`, `aria-checked`, `aria-live="polite"`, and screen-reader labels).

### Local Persistence

All user data stays private in the browser via `localStorage`:

- `pomodoro_tasks_list` — Array of task objects: `{ id, text, completed }`
- `pomodoro_analytics_history` — Daily map keyed by local date (`YYYY-MM-DD`): `{ focusMinutes, pomodoros }`

---

## Tech Stack

- **HTML5** — Semantic structure and inline SVG icons/progress ring
- **CSS3** — CSS Custom Properties (multi-theme pastel palette), Flexbox & responsive layout (`Plus Jakarta Sans` via Google Fonts)
- **Vanilla JavaScript (ES6+)** — State management, `localStorage` persistence, and Web Audio API synthesis

---

## Running Locally

No build step or package installation is needed.

### 1. Clone the repository

```bash
git clone https://github.com/gustavolsilva/get_started_with_google_antigravity.git
cd get_started_with_google_antigravity/pomodoro-timer
```

### 2. Start a local static server

Using **Python 3**:

```bash
python3 -m http.server 8000
```

Or using **Node.js**:

```bash
npx serve -l 8000 .
```

### 3. Open in your browser

Visit [http://localhost:8000/](http://localhost:8000/).

---

## Author

**Gustavo Lourenço** — [@gustavolsilva](https://github.com/gustavolsilva)
