/* One shared record of where the visitor is on the page. useJourney writes
   it on every scroll; the 3D scene reads it inside useFrame, the chapter
   indicator subscribes to it. Plain mutable object: no React re-renders on
   scroll. */

export const journey = {
  j: 0, // stage index + fraction of that stage passed by the viewport midline, eased
  chapter: 0, // 0 to 11
  cp: 0, // progress through the current chapter, 0 to 1
  page: 0, // whole-page scroll progress, 0 to 1
  vh: 0,
  phone: false,
  still: false, // prefers-reduced-motion
  hover: -1, // product card under the pointer, for the plinth spotlight
  stages: [], // { id, p, a, vis } per section; a is the animation progress used by the scene
}

/* How far each chapter's animation has run (0 to 1). Pinned chapters use
   their sticky progress; flowing chapters use how much of the section has
   scrolled past a line near the bottom of the viewport. */
export const stageA = (i) => journey.stages[i]?.a ?? 0

const subs = new Set()
export function subscribe(fn) {
  subs.add(fn)
  return () => subs.delete(fn)
}
export function emit() {
  for (const fn of subs) fn()
}
