import { services } from "@/data/site";
import { Section, SectionHead, Reveal } from "@/components/ui";

export default function Services() {
  return (
    <Section id="services">
      <SectionHead index="01" label="Services" title="Electrical and web work, in one place" />
      <div className="grid gap-px border border-line bg-line md:grid-cols-3">
        {services.map((s, i) => (
          <Reveal key={s.title} delay={i * 80} className="bg-surface p-6 sm:p-8">
            <p className="label mb-4 text-accent">0{i + 1}</p>
            <h3 className="text-xl font-semibold tracking-tight">{s.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">{s.body}</p>
            <ul className="mt-5 space-y-2 font-mono text-xs text-muted">
              {s.points.map((p) => (
                <li key={p} className="flex gap-2"><span className="text-accent">+</span>{p}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
