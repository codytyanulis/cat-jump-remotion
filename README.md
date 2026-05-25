# 🐱 Cat Jump — Remotion Animation

A cute cat jumping and falling animation built with Remotion.

## Setup

```bash
# 1. Install dependencies
npm install

# 2. Preview in browser (live studio)
npm start

# 3. Render to MP4 (1280×720, 5s at 30fps)
npm run build
```

## Compositions

| ID | Size | Duration | Description |
|---|---|---|---|
| `CatJump` | 1280×720 | 5s (150 frames) | Widescreen, 4 jump cycles |
| `CatJumpSquare` | 720×720 | 3s (90 frames) | Square, for social media |

## Render specific composition

```bash
# Widescreen
npx remotion render CatJump out/cat-jump.mp4

# Square (Instagram/TikTok)
npx remotion render CatJumpSquare out/cat-jump-square.mp4

# GIF output
npx remotion render CatJump out/cat-jump.gif --codec gif
```

## Features

- 🐱 Hand-drawn SVG cat with blush and whiskers
- 🌀 Squash & stretch physics on jump
- ✨ Stars at jump peak
- 😸 Blinking eyes
- 🌸 Swaying flowers
- ☁️ Drifting clouds
- 👤 Dynamic shadow
