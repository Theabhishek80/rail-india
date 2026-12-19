# RailPulse — India Destination Explorer

A React + JavaScript + Vite prototype with an interactive map of popular Indian destinations. Select a map marker or destination card to open its travel video/story panel.

## Requirements
- Node.js 20 or newer
- npm

## Run locally
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```

## Deploy to Vercel
Import the GitHub repository and use:
- Framework: Vite
- Root Directory: `.`
- Build Command: `npm run build`
- Output Directory: `dist`
- Install Command: `npm install`

This project uses JavaScript React (JSX), not TypeScript. No TypeScript compiler or type declaration packages are required.

Map tiles are provided by CARTO using OpenStreetMap data. Place photos are loaded from Unsplash. YouTube embeds/searches require an internet connection and may be subject to the video owner's embedding settings.
