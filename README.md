# Minesweeper

A browser-based Minesweeper game built as an educational project.

## Live Demo

- GitHub Pages: https://amgstrider.github.io/minesweeper/

## Features

- Dynamic board sizes: `10x10`, `15x15`, `25x25`
- Configurable mine count (`10` to `99`)
- Left click to open a cell, right click to place/remove a flag
- Auto-open for empty cells
- Game timer and turn counter
- Win/lose state with sound feedback
- Light/dark theme switch
- Sound on/off toggle
- Save and load the latest game state via `localStorage`
- Last 10 game results table (stored in `localStorage`)

## Tech Stack

- Vanilla JavaScript (ES modules)
- SCSS
- Webpack 5
- ESLint + Prettier

## Getting Started

### Prerequisites

- Node.js 18+ (recommended)
- npm

### Installation

```bash
npm install
```

### Run in Development

```bash
npm start
```

Starts `webpack-dev-server` and opens the app in your browser.

### Build for Production

```bash
npm run build
```

Production files will be generated in the `dist/` folder.

### Deploy to GitHub Pages

```bash
npm run deploy
```

This command publishes the `dist/` folder to the `gh-pages` branch.

## Available Scripts

- `npm start` — start local development server
- `npm run build` — create production build
- `npm run deploy` — deploy build to GitHub Pages
- `npm run lint` — run ESLint
- `npm run lint:fix` — auto-fix lint issues where possible

## Project Structure

```text
minesweeper/
├─ assets/
├─ src/
│  ├─ index.js
│  └─ scss/
├─ index.html
├─ webpack.config.js
└─ package.json
```

## Notes

- This repository is intended for learning purposes.
- UI text is partially localized from the original student implementation.
