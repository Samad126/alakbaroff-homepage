import { Download } from "lucide-react";
import { bio, certificates, educationItems, languages } from "@/lib/data";
import { portraitFull } from "@/lib/images";
import { Reveal } from "@/components/reveal";

export function About() {
  return (
    <section className="section" id="about">
      <div className="wrap about">
        <Reveal>
          <div className="frame">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img {...portraitFull} sizes="(max-width: 767px) 90vw, 460px" alt="Samad Alakbarov" loading="lazy" />
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <span className="label">About</span>
          <h2>About Samad.</h2>
          {bio.map((p) => (
            <p className="body" key={p}>{p}</p>
          ))}
          <ul className="edu">
            {educationItems.map((e) => (
              <li key={e.degree}>
                <strong>{e.degree}</strong>
                <span className="muted">{e.school} · {e.when}</span>
              </li>
            ))}
            <li>
              <strong>Languages</strong>
              <span className="muted">{languages.map((l) => `${l.name} (${l.level})`).join(" · ")}</span>
            </li>
            <li>
              <strong>Certificates</strong>
              {certificates.map((c) => (
                <span className="muted" key={c.name}>{c.name} — {c.issuer}, {c.when}</span>
              ))}
            </li>
          </ul>
          <a className="mini-link" href="/Samad_Alakbarov_CV.pdf" download>
            <Download size={14} aria-hidden="true" /> Download CV
          </a>
        </Reveal>
      </div>
    </section>
  );
}
