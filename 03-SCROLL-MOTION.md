# 03 Scroll and Motion Spec

## Global reduced motion
- Wrap the entire app in `<MotionConfig reducedMotion="user">`.
- Respect `prefers-reduced-motion`: disable cursor orbits, marquee motion, reveals, and count-ups; show static final states instead.

## HeroGrid (replaces hero video scrub)
- Pure CSS 3D perspective grid using low-opacity red grid lines.
- Soft radial red glow (`#8E3B3B`) behind the hero focal area.
- Linear fade mask dissolving the grid cleanly into `#000000`.
- No raster images or video scrub in the hero.

## Preloader
- Full-screen `#000000` overlay.
- Centered red `"MK"` monogram (`#8E3B3B`).
- 4 `AgentCursor` components orbiting smoothly around the monogram (transform-only rotation/translation).
- Fades out with `exit={{ opacity: 0 }}` when ready.

## CanvasCard
- Uses `whileInView` with `viewport={{ once: true, amount: 0.25 }}`.
- Starts slightly scaled down (`scale: 0.96`, `opacity: 0`) with a faint red border, animating to `scale: 1`, `opacity: 1`.
- Corner selection handles appear on hover (`opacity` transition only).

## TechMarquee
- Pure CSS infinite loop using `transform: translateX(-50%)`.
- Red dot separators between items.
- Pauses under `prefers-reduced-motion: reduce`.

## AgentCursor & Footer swarm
- All `AgentCursor` elements use `pointer-events-none`.
- Limit visible floating cursors to **3 to 4 on mobile**.
- In the **Footer**, `AgentCursor` components cluster into a circular swarm around the closing CTA/monogram.

## Counter
- Runs from `0` to target once when entering the viewport, using `tabular-nums`.
- Shows final value immediately under reduced motion.

## Performance rules
- Animate only `transform` and `opacity`. No layout-triggering animations.
