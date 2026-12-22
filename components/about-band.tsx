import { about } from "@/content/about";
import { profile } from "@/content/profile";

export function AboutBand() {
  return (
    <section id="about" className="band is-card">
      <div className="wrap split mb-0! items-start!">
        <h2 className="t-display-m">{about.paragraphs[0]}</h2>
        <div className="space-y-5">
          {about.paragraphs.slice(1).map((p) => (
            <p key={p}>{p}</p>
          ))}
          <p className="font-semibold">{profile.availability}</p>
          <a href={profile.resumeUrl} download className="btn">
            Download my résumé
          </a>
        </div>
      </div>
    </section>
  );
}
