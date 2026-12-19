# RailStory — India Place Explorer UI

A first frontend prototype: explore an India map, select popular destinations, and open a video/story panel.

## Requirements
- Node.js 20+ recommended
- npm
- Internet connection (map tiles, fonts and remote images/videos are loaded online)

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (usually http://localhost:5173).

## Build
```bash
npm run build
npm run preview
```

## Deploy to Vercel
1. Push this folder to a GitHub repository.
2. Import the repository in Vercel.
3. Framework preset: Vite.
4. Build command: `npm run build`.
5. Output directory: `dist`.

No API key is required for this first UI prototype. The map uses CARTO's public basemap tiles based on OpenStreetMap data. Place videos currently include verified YouTube embeds for Taj Mahal and Qutub Minar; other places open a YouTube search inside the video panel until a specific video is curated.

## Notes
- This is a destination explorer UI, not train tracking yet.
- Map and remote media require internet access.
- For production use, review the tile provider's usage policy and curate licensed/official videos for each destination.
