"use client";
import { useEffect, useRef } from "react";
import { drawEye } from "./tiles";

/**
 * The 3D mosaic behind a page. Put it before <main>; it finds the sections
 * marked data-stage and builds a scene in each. Without WebGL
 * the sections keep their own ground colours and the eye is drawn flat.
 */
export function Mosaic() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    let stop: (() => void) | undefined;
    let gone = false;
    const flat = () => {
      root.dataset.flat = "";
      const canvas = document.querySelector<HTMLCanvasElement>("[data-eye-flat]");
      if (!canvas) return;
      canvas.hidden = false;
      drawEye(canvas);
    };
    const phone = matchMedia("(max-width: 820px)");
    // The marketing page shows this page on a small screen of its own. A phone
    // shouldn't run two of these at once, so it gets the flat eye there.
    if (window.self !== window.top && phone.matches) {
      flat();
      return;
    }
    // three.js is large, so it loads after the page is readable.
    let restart = () => {};
    import("./engine")
      .then(({ startMosaic }) => {
        if (gone) return;
        restart = () => {
          stop?.();
          stop = startMosaic(root, phone.matches);
        };
        restart();
        phone.addEventListener("change", restart);
        root.dataset.on = "";
      })
      .catch(flat);
    return () => {
      gone = true;
      phone.removeEventListener("change", restart);
      stop?.();
      delete root.dataset.on;
    };
  }, []);

  return <div ref={ref} className="mosaic" aria-hidden="true" />;
}
