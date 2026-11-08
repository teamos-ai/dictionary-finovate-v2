/**
 * Smooth in-page navigation.
 *
 * The audit is a single scroll-driven page, but native anchor navigation
 * (`<a href="#section">`) does not reliably fire a scroll here — the heavy
 * section panels mount after the hash changes, so the browser's jump-to-fragment
 * lands on the wrong offset and the page stays put. Route every in-page link
 * through scrollIntoView instead — the same call Overview's folder jump() and
 * the on-load deep-link handler already use successfully.
 */
export function scrollToSection(e: { preventDefault: () => void }, id: string) {
  const el = document.getElementById(id);
  if (!el) return; // nothing to scroll to — let the browser handle it
  e.preventDefault();
  el.scrollIntoView({ behavior: "smooth", block: "start" });
  try {
    history.replaceState(
      null,
      "",
      id === "top" ? location.pathname + location.search : `#${id}`
    );
  } catch {
    /* history API unavailable — the scroll already happened */
  }
}
