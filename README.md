# Placement Hub 2027

A personal placement-preparation workspace focused on TCS NQT practice, study planning and consistent learning.

## What's included

- **Dashboard:** Pomodoro focus timer, daily task overview, study-time summary, streak, XP and study wallet.
- **Daily Plan:** Create, update and complete study tasks.
- **Aptitude:** Chapter-based lessons, practice questions and timed mixed tests.
- **Python & Coding:** Python lessons and the existing DSA topic/problem library.

The handover version keeps the scope focused. Semester, Projects, Settings and the separate Rewards page are not part of the active application navigation.

## Run locally

Use Node.js 22 or a compatible current LTS release.

```bash
npm ci
npm run dev
```

## Quality checks

```bash
npm run lint
npm test
npm run build
```

## Progress and browser data

Study plans, learning progress and focus-session data are stored in the browser's local storage on the device where the app is used. Continue using the same browser on the same device to keep using that local progress. Clearing browser site data or switching browsers/devices can make that progress unavailable.

There is no account sign-in or cross-device synchronization in this version.
