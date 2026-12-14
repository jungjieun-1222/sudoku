# Sudoku (Customized Super Sudoku)

[![License](https://img.shields.io/badge/license-MIT-blue.svg?style=flat-square)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22.18-16a34a?style=flat-square)](https://nodejs.org/)
[![Languages](https://img.shields.io/badge/languages-8-0ea5e9?style=flat-square)](#-languages)

A customized Sudoku web application based on the MIT-licensed open-source project [**TN1ck/super-sudoku**](https://github.com/TN1ck/super-sudoku) by Tom Nick.

---

## ✨ Customizations in This Repository

- **Korean (`한국어`) Localization**: Added full Korean translation ([`src/locales/ko.json`](./src/locales/ko.json)) and language selector support (now **8 languages** total).
- **Mobile Portrait UI Redesign**:
  - Updated typography to a crisp system sans-serif stack and refined the default light palette (white background, cobalt-blue accents, sky-blue active/match cell highlights).
  - Enlarged Sudoku grid, cell digits, and bottom `1–9` number bar with cleaner spacing.
  - Placed the `1–9` number bar directly below the board, followed by the action controls (`Undo`, `Erase`, `Notes`, `Hint`), and moved top menu actions (`Language`, `Dark mode`, `Clear`, `Pause`, `New game`) right above `Settings`.
- **Mobile Landscape Layout (`phone-landscape`)**:
  - Expanded the Sudoku board to fill the available screen height on short landscape viewports.
  - Enlarged the right-side `3×3` number pad while keeping controls, top bar actions, and the settings toggle compact.

---

## 🚀 Core Features (from Super Sudoku)

### 🎮 Gameplay
- **30,000+ Puzzles**: 6,000+ puzzles per level across **5 difficulties** (*Easy, Medium, Hard, Expert, Evil*), generated and rated with an AC-3 + backtracking solver.
- **Hints, Undo & Redo**: Single-cell hints and full move history (`Ctrl/Cmd + Z` / `Y`).
- **Automatic Local Saving**: Progress, notes, timer, solve counts, and best times are saved locally in `localStorage`.
- **Shareable Links & Print Support**: Share exact puzzle states via URL or print clean black-and-white sheets.
- **Custom Puzzle Creator**: Add your own puzzles with background solvability and uniqueness checks.

### 📝 Notes & Helpers
- **Desktop Circle Menu**: Click any cell for a radial number menu, or right-click to toggle pencil notes.
- **Auto & Manual Notes**: Optional auto-generated candidates, conflict highlighting, wrong-entry alerts, and digit occurrence counts.

### 🎨 Look & Feel
- **3 Themes × Light & Dark Modes**: **Default**, **Paper**, and **High Contrast**, each supporting Light and Dark palettes.
- **Works Offline (PWA)**: Installable Progressive Web App with offline support.

### 🌍 Languages
Translated into **8 languages** with automatic browser language detection:
**English** · **Français** · **Español** · **Deutsch** · **Italiano** · **Português** · **中文** · **한국어**

---

## ⌨️ Keyboard Shortcuts

| Action | Shortcut |
| :--- | :--- |
| **Move around the board** | `Arrow Keys` |
| **Set number / toggle note** | `1` – `9` |
| **Delete number** | `Backspace` |
| **Pause / resume game** | `Escape` |
| **Get a hint** | `H` |
| **Toggle notes mode** | `N` |
| **Undo / Redo** | `Ctrl / Cmd` + `Z` / `Y` |
| **Copy / Paste notes** | `Ctrl / Cmd` + `C` / `V` |

---

## 🛠️ Development Setup

### Prerequisites
- **Node.js** `>= 22.18`
- **Vite+ (`vp`)** (included in `devDependencies` and invoked via npm scripts)

### Quick Start

```bash
# Clone the repository
git clone https://github.com/jungjieun-1222/sudoku.git
cd sudoku

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at `http://127.0.0.1:3000`.

### Common Commands

```bash
# Build for production (output in dist/)
npm run build

# Format, lint, and typecheck
npm run check

# Run unit tests
npm test

# Run Playwright end-to-end tests
npm run test:e2e
```

---

## 📄 License & Attribution

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

- Original project: [TN1ck/super-sudoku](https://github.com/TN1ck/super-sudoku) (`Copyright (c) 2023 Tom Nick`)
- Icons: [Phosphor Icons](https://phosphoricons.com/)
