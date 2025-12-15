# Voooch.co — Streaming Platform Prototype

Dark-mode streaming platform prototype built with **Vue 3 + Vite + TypeScript**, Tailwind CSS, Pinia, Vue Router and mock API/WebSocket layers. UI follows the provided tech spec with 9 core pages (auth flow, home, top, streamer, stream watch, profile/settings, start stream, search).

## Stack

- Vue 3 (Composition API) + Vite
- TypeScript + Pinia + Vue Router
- Tailwind CSS (custom dark palette) + @vueuse/motion
- hls.js for video playback, EventTarget-based mock WebSocket chat, in-memory REST mocks

## Getting Started

```bash
npm install
cp .env.example .env.local   # optional override for API/WS URLs
npm run dev
```

Visit http://localhost:5173.

## Scripts

- `npm run dev` — start Vite dev server
- `npm run build` — vue-tsc type-check + production build
- `npm run preview` — preview the production bundle locally

## Highlights

- Auth: register (nickname/email/password + agreement), login (email or nickname), 3-step password reset with 6-digit code and resend timer.
- Home feed: featured stream hero, lazy categories, horizontal top streamers with “Показать все”, infinite scroll of cards with hover CTA.
- Stream watch: HLS player + keyboard shortcuts (Space, F, M, ←/→), clip button, chat drawer with auto-scroll + paid highlights + moderation stubs, tabs for описание/донаты/расписание/клипы.
- Streamer page tabs (Live/Upcoming/History) with horizontal history scroller.
- Profile/settings: avatar cropper stub, per-field save buttons, social OAuth placeholders, stream keys with show/hide/copy/regenerate, security + notifications + developer placeholder.
- Start stream form with category, thumbnail placeholder, privacy, scheduling, hashtags.

## Keyboard Shortcuts

- `Space` — Play/Pause
- `F` — Fullscreen
- `M` — Mute/Unmute
- `← / →` — Seek -/+ 5s
- `Esc` — Browser-handled exit fullscreen/close modals

## Structure

```
src/
  components/
    auth/ layout/ profile/ stream/ pages/
  store/
  services/   # mock REST + WebSocket helpers
  utils/
  router/
```

Swap the mock services (`src/services`) with real API calls when backend is ready; the rest of the UI is production-ready and fully typed. Micro-interactions (hover scale 1.05/180 ms, login/register slide 360 ms cubic-bezier(.22,.9,.24,1)) match the spec.
