# CloudPath

Interactive developer roadmap platform with 50 roadmaps, 316+ learning nodes, progress tracking, 17 accent themes, light/dark mode, and course resource links.

**Built with:** React 19 + Vite 8 + Tailwind CSS v4 + Framer Motion + Lucide React

## Features

- 50 developer roadmaps (Frontend, Backend, DevOps, AI/ML, Cloud, etc.)
- 316+ learning nodes with completion tracking
- Progress dashboard with streaks & badges (localStorage)
- 17 accent color themes + light/dark mode
- Search across all topics and roadmaps
- Curated course links (Udemy + free) per roadmap
- Fully static — no backend, no database

## Quick Start

```bash
npm install
npm run dev        # dev server at http://localhost:5173
npm run build      # production build to dist/
npm run preview    # preview production build
```

## Deploy

```bash
npm run build
aws s3 sync ./dist s3://your-bucket-name --delete
```

Enable S3 static hosting → Error document: `index.html`.

## Project Structure

```
src/
├── components/    # UI components (Sidebar, SearchModal, ThemePicker, etc.)
├── contexts/      # ThemeContext (themes + light/dark mode)
├── data/          # Roadmap data + course links
├── hooks/         # useLocalStorage (progress, streaks, badges)
├── pages/         # Home, Roadmaps, RoadmapViewer, Dashboard, About
├── App.jsx        # Main app with page routing
└── index.css      # Themes, light mode overrides, utility classes
```

## Author

Made by [aveek29](https://github.com/aveek29) · [Portfolio](https://aveekcloud-tech.vercel.app/)
