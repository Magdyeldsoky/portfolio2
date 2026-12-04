import { useState } from "react";
import { webProjects, electricalProjects, studyCase as sc, asset } from "@/data/site";
import { Section, SectionHead, Reveal, Tag, Icon, Img } from "@/components/ui";

export default function Projects() {
  const [tab, setTab] = useState("electrical");
  const list = tab === "electrical" ? electricalProjects : webProjects;
  return (
    <Section id="projects">
      <SectionHead index="02" label="Projects" title="Selected work" />
      <div role="tablist" className="mb-8 inline-flex border border-line-strong">
        {[["electrical", "Electrical"], ["web", "Web"]].map(([k, l]) => (
          <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)}
            className={`px-6 py-2.5 font-mono text-xs uppercase tracking-widest transition-colors ${tab === k ? "bg-accent text-white" : "text-muted hover:text-accent"}`}>
            {l}
          </button>
        ))}
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        {list.map((p) => {
          const external = p.href.startsWith("http");
          return (
            <Reveal key={tab + p.title} className="flex flex-col border border-line bg-surface p-6 transition-colors hover:border-accent">
              <p className="label mb-3">{p.kind}</p>
              <h3 className="text-xl font-semibold tracking-tight">{p.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{p.summary}</p>
              <div className="mt-5 flex flex-wrap gap-2">{p.tech.map((t) => <Tag key={t}>{t}</Tag>)}</div>
              <a href={p.href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="mt-6 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-accent">
                {p.action} <Icon name="arrow" className="h-4 w-4" />
              </a>
            </Reveal>
          );
        })}
      </div>
      {tab === "web" && (
        <div className="mt-16">
          <p className="label mb-3">Case study</p>
          <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">{sc.title}</h3>
          <p className="mt-4 max-w-3xl leading-relaxed text-muted">{sc.intro}</p>
          <div className="mt-8 border border-line bg-surface p-2">
            <video className="w-full bg-black" controls muted loop playsInline preload="none" poster={asset(sc.poster)} aria-label="Screen recording of the student view">
              <source src={asset(sc.video)} type="video/mp4" />
            </video>
            <p className="p-2 text-xs text-muted">Screen recording of the student view.</p>
          </div>
          <div className="mt-8 grid gap-8 lg:grid-cols-2">
            {[sc.student, sc.instructor].map((v) => (
              <div key={v.label}>
                <p className="label mb-3 text-accent">{v.label}</p>
                <ul className="mb-4 space-y-1.5 text-sm text-muted">
                  {v.points.map((t) => <li key={t} className="flex gap-2"><span className="text-accent">+</span>{t}</li>)}
                </ul>
                <div className="grid gap-3">
                  {v.shots.map((g) => (
                    <figure key={g.src} className="border border-line bg-surface p-2">
                      <Img src={g.src} alt={g.alt} className="w-full" />
                      <figcaption className="mt-2 text-xs text-muted">{g.caption}</figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-2">
            {sc.tech.map((t) => <Tag key={t}>{t}</Tag>)}
            <a href={sc.href} target="_blank" rel="noopener noreferrer" className="ml-2 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-accent">
              Open the live app (sign-in needed) <Icon name="arrow" className="h-4 w-4" />
            </a>
          </div>
        </div>
      )}
    </Section>
  );
}
