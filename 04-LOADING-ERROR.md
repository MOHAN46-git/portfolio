# 04 Loading and Error States

## Loading (FR6)
- Component: `components/preloader.tsx` (replaces the 4-second flight loading clip).
- Visual: full-screen `#000000` overlay with a muted deep red `"MK"` monogram (`#8E3B3B`) and 4 orbiting `AgentCursor` components.
- Behaviour:
  1. Show on initial paint.
  2. Animate cursor orbits smoothly using `transform` only.
  3. Fade out with `exit={{ opacity: 0 }}` once the page is ready.
- Reduced motion: show the static `"MK"` monogram without orbiting animation.

## Error (FR7)
- Component: `components/error-state.tsx`, reused per section and for the whole page.
- Media: `/videos/error-crash-landing.mp4` and optional `.webm`, 4 s, 12 to 15 fps. Poster: `/images/error-poster/frame_001.jpg`.
- Behaviour:
  1. Play once, hold the last frame.
  2. Show "Couldn't load this section" and a Retry button below the clip.
  3. Retry replays the clip from the start and re-runs the failed request.
- Reduced motion: show the poster and text only.

## Accessibility
- Preloader has `role="status"` and `aria-live="polite"`.
- Error has `role="alert"`. Retry is a real `<button>`.
- Decorative videos and cursors use `aria-hidden="true"`. Text carries the meaning.
