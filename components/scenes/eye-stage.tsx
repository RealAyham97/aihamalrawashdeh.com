"use client";
import { mosaic } from "@/components/mosaic/state";
import { profile } from "@/content/profile";
import Link from "next/link";

/** The home page's opening: the mosaic as an eye that looks back. */
export function EyeStage() {
  return (
    <section id="top" className="stage is-eye" data-stage="eye">
      <div className="pin">
        <canvas data-eye-flat className="eye-flat" width="1500" height="860" hidden />
        <div className="hero-copy" data-stage-fade>
          {/* One h1 with the headline and who it is, so search engines get both. */}
          <h1>
            <span className="t-display-l block">{profile.pitch}</span>{" "}
            <span className="mt-3 block text-lg font-medium leading-snug">
              {profile.name}, {profile.role} in {profile.location}
            </span>
          </h1>
          <div>
            <p>
              Websites, dashboards, automations, and the marketing that gets them used, in Arabic
              and English.
            </p>
            <div className="buttons mt-5 max-[820px]:mt-3.5">
              <Link href="/contact" className="btn">
                Tell me what’s broken
              </Link>
              <button
                type="button"
                className="btn is-ghost needs-3d"
                onClick={() => mosaic.shock(2.3)}
              >
                Break the eye
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
