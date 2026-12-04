import { useState } from "react";
import { webProjects, electricalProjects } from "@/data/site";
import { Section, SectionHead, Reveal, Tag, Icon } from "@/components/ui";

export default function Projects() {
  const [tab, setTab] = useState("web");
  const list = tab === "web" ? webProjects : electricalProjects;
  return (
    <Section id="projects">
      <SectionHead index="02" label="Projects" title="Selected work" />
      <div role="tablist" className="mb-8 inline-flex border border-line-strong">
        {[["web", "Web"], ["electrical", "Electrical"]].map(([k, l]) => (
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
    </Section>
  );
}
