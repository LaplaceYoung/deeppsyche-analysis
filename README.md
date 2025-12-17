# <div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# DeepPsyche Analysis

A modern, interactive web application built with **React 19**, **Vite**, and **TypeScript** that visualizes psychological analysis data through dynamic charts and quizzes. This repository contains everything needed to run, develop, and deploy the app locally or to AI Studio.

---

## Table of Contents
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Usage](#usage)
- [Available Scripts](#available-scripts)
- [Environment Variables](#environment-variables)
- [Contributing](#contributing)
- [License](#license)

---

## Features
- **Interactive Quiz** – Engaging multiple‑choice questions with real‑time scoring.
- **Radar Chart Visualization** – Shows user‑profile metrics using `recharts`.
- **Responsive UI** – Built with Tailwind‑CSS utilities and `tailwind-merge` for a sleek, modern look.
- **Component‑Driven Architecture** – Reusable components (`Landing`, `Quiz`, `Results`, `RadarChart`).
- **AI Studio Integration** – Deployable directly to Google AI Studio.

---

## Tech Stack
- **React 19** – UI library.
- **Vite 6** – Fast dev server & bundler.
- **TypeScript** – Type‑safe development.
- **Tailwind‑CSS** – Utility‑first styling.
- **Recharts** – Charting library for radar visualizations.
- **Lucide‑React** – Icon set.
- **clsx** – Conditional class name utility.

---

## Project Structure
```
deeppsyche-analysis/
├─ .env.local            # Environment variables (e.g., GEMINI_API_KEY)
├─ .gitignore
├─ App.tsx                # Root React component
├─ README.md              # This documentation
├─ components/            # UI components
│   ├─ Landing.tsx
│   ├─ Quiz.tsx
│   ├─ RadarChart.tsx
│   ├─ Results.tsx
│   └─ ui/               # Shared UI primitives
├─ constants.ts           # Global constants
├─ index.html
├─ index.tsx              # Entry point for Vite
├─ metadata.json          # Project metadata for AI Studio
├─ package.json           # NPM scripts & dependencies
├─ tsconfig.json
├─ types.ts               # TypeScript type definitions
├─ utils.ts               # Helper utilities
└─ vite.config.ts         # Vite configuration
```

---

## Installation
```bash
# Clone the repository
git clone https://github.com/your-username/deeppsyche-analysis.git
cd deeppsyche-analysis

# Install dependencies
npm install
```

### Prerequisites
- **Node.js** (v20 or later)
- **npm** (comes with Node)
- A **Gemini API key** – add it to `.env.local` as `GEMINI_API_KEY`.

---

## Usage
```bash
# Start the development server
npm run dev
```
Open your browser at `http://localhost:5173` (or the URL shown in the terminal). The app will hot‑reload as you edit source files.

### Deploy to AI Studio
1. Push the repository to GitHub.
2. In AI Studio, import the repository using the **Drive** link shown in the original README.
3. Configure the `GEMINI_API_KEY` secret in the AI Studio environment settings.
4. Deploy – AI Studio will automatically run `npm run build` and serve the app.

---

## Available Scripts
| Script | Description |
|--------|-------------|
| `dev`   | Starts Vite dev server (hot‑reload). |
| `build` | Bundles the app for production. |
| `preview` | Serves the production build locally. |

---

## Environment Variables
Create a `.env.local` file at the project root:
```
GEMINI_API_KEY=your_gemini_api_key_here
```
The key is required for any Gemini‑based AI features.

---

## Contributing
Contributions are welcome! Please follow these steps:
1. Fork the repository.
2. Create a feature branch (`git checkout -b feature/awesome-feature`).
3. Make your changes and ensure the app still builds (`npm run build`).
4. Open a Pull Request with a clear description of your changes.

---

## License
This project is licensed under the **MIT License** – see the `LICENSE` file for details.

---

*Happy coding!*
