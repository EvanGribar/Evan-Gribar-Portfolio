// The entrance animation plays once per browser session. Home sets this
// sessionStorage key once the animation has run, and an inline script in the
// layout reads it before the first paint, so a return visit never flashes the
// animation's starting frame.
export const SEEN_KEY = 'eg-seen'

export const seenScript = `try{if(sessionStorage.getItem('${SEEN_KEY}'))document.documentElement.classList.add('seen')}catch(e){}`

// How long after mount every entrance animation has finished: the last group
// starts at 9 × 38 ms + 60 ms and runs 0.6 s, and the header rule ends at
// 1.02 s.
export const ENTRANCE_MS = 1200

// Takes the entrance animation off the page once it has played. The entrance
// fades rows in out of a blur, and iOS Safari can leave a row stuck blurred
// after a filter animation ends, so the animation is removed outright rather
// than left holding its last frame. Its end state matches the resting styles,
// so nothing moves.
export function endEntrance() {
  document.documentElement.classList.add('seen')
}
