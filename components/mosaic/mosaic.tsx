"use client";
import { useEffect, useRef } from "react";
import { startFlat } from "./flat";

/**
 * The 3D mosaic behind a page. Put it before <main>; it finds the sections
 * marked data-stage and builds a scene in each, or a still picture on a machine
 * that can't run it.
 */
export function Mosaic() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    // Some service pages have no scene, so there is nothing to load or draw.
    if (!root || !document.querySelector("[data-stage]")) return;
    const html = document.documentElement;
    const phone = matchMedia("(max-width: 820px), (max-height: 500px)");
    const calm = matchMedia("(prefers-reduced-motion: reduce)");
    let stop: (() => void) | undefined;
    let restart = () => {};
    let gone = false;
    const flat = () => {
      if (gone) return;
      restart = () => {};
      stop?.();
      delete root.dataset.on;
      html.removeAttribute("data-3d"); // the next pages don't try again
      stop = startFlat();
    };
    if (html.hasAttribute("data-3d"))
      // three.js is large, so it loads after the page is readable.
      import("./engine")
        .then(({ startMosaic }) => {
          if (gone) return;
          restart = () => {
            stop?.();
            stop = undefined;
            stop = startMosaic(root, {
              phone: phone.matches,
              still: calm.matches,
              tooSlow: flat,
            });
          };
          restart();
          root.dataset.on = "";
        })
        .catch(flat);
    else flat();
    const change = () => restart();
    phone.addEventListener("change", change);
    calm.addEventListener("change", change);
    return () => {
      gone = true;
      phone.removeEventListener("change", change);
      calm.removeEventListener("change", change);
      stop?.();
      delete root.dataset.on;
    };
  }, []);

  return <div ref={ref} className="mosaic" aria-hidden="true" />;
}
