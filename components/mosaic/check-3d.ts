/**
 * Runs in the <head>, before anything shows, and marks the page data-3d when
 * the browser is new enough for it. Without the mark, and without JavaScript,
 * the stylesheet lays the stages out for still pictures.
 *
 * The marketing page shows the home page on a small screen of its own. That one
 * goes without when the page around it does, and on phones, which shouldn't run
 * two at once.
 */
export const CHECK_3D = `(function () {
  var ok = window.WebGL2RenderingContext && window.CSS && CSS.supports("color", "color-mix(in oklab, red, red)");
  if (self !== top) ok = ok && !matchMedia("(max-width: 820px)").matches && parent.document.documentElement.hasAttribute("data-3d");
  if (ok) document.documentElement.setAttribute("data-3d", "");
})()`;
