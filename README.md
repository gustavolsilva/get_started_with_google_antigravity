# Get Started with Google Antigravity

Hands-on lab repository based on the Google Cloud Qwiklabs lab **[Get Started with Google Antigravity](https://explore.qwiklabs.com/focuses/10158?catalog_rank=%7B%22rank%22%3A2%2C%22num_filters%22%3A0%2C%22has_search%22%3Afalse%7D&parent=catalog)**.

This repository contains the lab task summaries and the **Pause & Focus** Pomodoro Timer web application built during the lab.

---

## Project Structure

```text
get_started_with_google_antigravity/
├── README.md                       # Project overview and documentation
├── summary_task1.md                # Task 1 summary (Qwiklabs account & GCP project info)
└── pomodoro-timer/                 # Task 2 web application ("Pause & Focus")
    ├── index.html                  # Semantic dashboard layout (Timer, Tasks & Insights)
    ├── style.css                   # Pastel multi-theme styling and responsive grid
    ├── app.js                      # Timer logic, Web Audio chime, Task Tracker & Analytics
    └── summary_task2.md            # Task 2 summary and feature verification notes
```

---

## Lab Tasks

- **Task 1 ([`summary_task1.md`](./summary_task1.md)):** Recorded the active Qwiklabs student user account and Google Cloud project ID.
- **Task 2 ([`pomodoro-timer/summary_task2.md`](./pomodoro-timer/summary_task2.md)):** Built and verified the **Pomodoro Timer** web application (`pomodoro-timer/`), served locally on port `8000` (`http://localhost:8000/`).

---

## Pomodoro Timer (`Pause & Focus`)

A zero-dependency, responsive Pomodoro productivity dashboard built with **HTML5, CSS3, and Vanilla JavaScript**.

### Features

- **Multi-Mode Timer with Dynamic Pastel Themes**
  - **Focus** (`25:00`) — Soft Pastel Sage theme
  - **Short Break** (`05:00`) — Soft Pastel Sky theme
  - **Long Break** (`15:00`) — Soft Pastel Lavender theme
  - Animated SVG circular progress ring, Start/Pause/Resume & Reset controls, live countdown in the browser tab title, and a gentle **Web Audio API** completion chime.
- **Focus Tasks (Task Tracker)**
  - Add tasks via form input (`Enter` or `+` button).
  - Toggle completion with strikethrough styling and live `completed / total` badge counter.
  - Delete individual tasks or bulk-remove completed items (`Clear completed`).
  - Automatic persistence in browser `localStorage` (`pomodoro_tasks_list`).
- **Focus Insights (Analytics Dashboard)**
  - Tracks **Today's Focus** time, completed **Pomodoros**, and consecutive **Day Streak**.
  - Interactive **Past 7 Days** bar chart with hover tooltips and weekly total.
  - Persistent daily history in `localStorage` (`pomodoro_analytics_history`), plus a **Load Demo Stats / Reset to Real** toggle to preview sample data.
- **Keyboard Shortcuts & Accessibility**
  - `Space` — Start / Pause timer
  - `R` — Reset current timer
  - Semantic ARIA roles/attributes (`tablist`, `checkbox`, `aria-live`, keyboard navigation).

---

## Running Locally

No build step or external packages are required. Serve the `pomodoro-timer` directory with any static HTTP server, for example Python:

```bash
cd pomodoro-timer
python3 -m http.server 8000
```

Then open [http://localhost:8000/](http://localhost:8000/) in your browser.
