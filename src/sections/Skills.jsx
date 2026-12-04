import { skillGroups } from "@/data/site";
import { Section, SectionHead, Reveal } from "@/components/ui";

export default function Skills() {
  return (
    <Section id="skills">
      <SectionHead index="05" label="Skills" title="Tools I work with" />
      <div className="grid gap-px border border-line bg-line md:grid-cols-2 lg:grid-cols-4">
        {skillGroups.map((g) => (
          <Reveal key={g.group} className="bg-bg p-6">
            <p className="label mb-5 text-accent">{g.group}</p>
            <ul className="flex flex-wrap gap-2">
              {g.items.map((i) => <li key={i} className="rounded-sm border border-line-strong px-2.5 py-1.5 font-mono text-xs">{i}</li>)}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
