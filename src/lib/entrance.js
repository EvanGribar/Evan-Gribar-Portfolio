// The entrance animation plays once per browser session. Home sets this
// sessionStorage key once the animation has run, and an inline script in the
// layout reads it before the first paint, so a return visit never flashes the
// animation's starting frame.
export const SEEN_KEY = 'eg-seen'

export const seenScript = `try{if(sessionStorage.getItem('${SEEN_KEY}'))document.documentElement.classList.add('seen')}catch(e){}`
