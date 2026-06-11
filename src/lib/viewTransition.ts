// Riadenie smeru prechodov pre View Transitions API.
// Poradie položiek v navigácii určuje, ktorým smerom obsah „sliduje".

export const NAV_ORDER = [
  "/",
  "/devices",
  "/alerts",
  "/maintenance",
  "/reports",
  "/settings",
] as const;

function topLevelIndex(path: string): number {
  // Detail zariadenia patrí pod /devices
  const base = path.startsWith("/devices/") ? "/devices" : path;
  return NAV_ORDER.indexOf(base as (typeof NAV_ORDER)[number]);
}

/**
 * Nastaví smer prechodu na <html data-nav-dir> ešte pred tým, než React Router
 * spustí startViewTransition — vďaka tomu CSS vie, ktorým smerom slidovať.
 *
 * - "forward" / "back": slide medzi súrodencami v navigácii
 * - odstránený atribút: jemný cross-fade (napr. otvorenie detailu cez morph)
 */
export function setNavDirection(from: string, to: string): void {
  const a = topLevelIndex(from);
  const b = topLevelIndex(to);
  const root = document.documentElement;

  if (a === -1 || b === -1 || a === b) {
    // Nie je to slide medzi sekciami (napr. zoznam -> detail) → cross-fade.
    root.removeAttribute("data-nav-dir");
    return;
  }
  root.setAttribute("data-nav-dir", b > a ? "forward" : "back");
}
