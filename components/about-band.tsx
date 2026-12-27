import { Portrait } from "@/components/portrait";
import { about } from "@/content/about";
import { resumeRequest } from "@/content/contact";
import { profile } from "@/content/profile";

export function AboutBand() {
  return (
    <section id="about" className="band is-card">
      <div className="wrap split mb-0! items-start!">
        <div>
          <h2 className="t-display-m">{about.paragraphs[0]}</h2>
          <Portrait />
        </div>
        <div className="space-y-5">
          {about.paragraphs.slice(1).map((p) => (
            <p key={p}>{p}</p>
          ))}
          <p className="font-semibold">{profile.availability}</p>
          <a href={resumeRequest.href} className="btn">
            Request my résumé
          </a>
        </div>
      </div>
    </section>
  );
}
