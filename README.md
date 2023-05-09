# Playwright E2E Flows

## Features

- Serial e2e flow with storage state reuse.
- Network routing stubs for deterministic UI.
- Vite app under test in `src/` with specs in `e2e/`.

## Stack

- react 18.2.0
- react-dom 18.2.0
- vite 3.2.11

## Scripts

Run `npm install && npm run dev` for local development.

App entry / hub: `index.html`.

## Project Structure

- `index.html` — start here.
- `e2e/` — Playwright tests.
- `package.json` — dependencies and npm scripts.
- `playwright/` — lab files.
- `src/` — application source.
- `vite.config.js` — tooling config.
