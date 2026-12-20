/*
 * The color theme (docs/DESIGN.md, section 3). The site opens in the dark
 * theme, whatever the system prefers, until the visitor picks a theme with the
 * button in the navbar. That choice is kept in localStorage and written to
 * `data-theme` on <html>, which `src/app/globals.css` reads.
 */

export type Theme = "light" | "dark";

/** The localStorage key of the visitor's choice. */
export const THEME_STORAGE_KEY = "theme";

/*
 * Runs from <head> before the first paint, so a saved theme never shows the
 * other one first. With no saved choice, an unknown value or blocked storage
 * it does nothing, and the default (dark) applies.
 */
export const themeScript = `(function(){try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;
