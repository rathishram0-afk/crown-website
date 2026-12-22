/** How long after a visitor has seen the homepage intro before it plays again. */
export const INTRO_REPLAY_AFTER_MS = 24 * 60 * 60 * 1000; // 24 hours
export const INTRO_STORAGE_KEY = "crownedia-intro-seen-at";
export const INTRO_SEEN_ATTR = "data-intro-seen";

/**
 * Runs inline in <head> before first paint (see app/layout.tsx). If the intro was seen
 * recently it marks <html>, and CSS (app/globals.css) hides the loader overlay at once,
 * so returning visitors never get a burgundy flash while the page hydrates.
 */
export const INTRO_SEEN_SCRIPT = `try{var t=+localStorage.getItem("${INTRO_STORAGE_KEY}");if(t&&Date.now()-t<${INTRO_REPLAY_AFTER_MS})document.documentElement.setAttribute("${INTRO_SEEN_ATTR}","")}catch(e){}`;
