---
name: Framer Motion + sticky positioning freeze
description: A motion.* element that is directly position:sticky and also has initial/animate transform props can get stuck permanently at its initial (invisible) values instead of animating.
---

Symptom: a `motion.nav` (or any `motion.*`) element styled with `sticky top-0 ...` and given
`initial={{ opacity: 0.001, y: -N }}` / `animate={{ opacity: 1, y: 0 }}` never reaches its
animated end state — `getComputedStyle` on it stays at the initial values indefinitely (verified
by polling computed opacity over several seconds), even though sibling motion elements with the
same delay/duration pattern animate correctly. No console errors are thrown; the bug is silent.

**Why:** Framer Motion has special internal handling for elements with `position: sticky` (it
uses IntersectionObserver-based tracking to keep sticky elements positioned correctly during
scroll/layout). That special-cased handling conflicts with a manually-driven transform/opacity
animation applied to the same element, so the animation never commits past its initial frame.

**How to apply:** Never put `sticky` (or `fixed`, similarly) directly on the animated `motion.*`
element. Split responsibilities: a plain (non-motion) element carries `sticky top-0 ...`, and a
`motion.div` *child* inside it carries the `initial`/`animate`/`transition` props. This reliably
fixes the freeze — verified by instrumenting computed opacity before/after the split (stuck at
0.001 forever before, reaching ~1 within the expected transition window after).

Also note: automated screenshot tools may capture the page ~1s after navigation, before
delay ≥ 1s entrance animations finish — that's expected and not itself a bug. Confirm animation
completion by polling `getComputedStyle(...).opacity` on a live page over several seconds (e.g.
via a temporary `console.log` in a `useEffect`) rather than judging from a single screenshot.
