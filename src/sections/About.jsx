import { about } from "@/data/site";
import { Section, SectionHead, Reveal, Img } from "@/components/ui";

export default function About() {
  return (
    <Section id="about">
      <SectionHead index="04" label="About" title="Two sides of the same engineering" />
      <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr]">
        <Reveal>
          {about.paragraphs.map((p) => <p key={p} className="mb-5 leading-relaxed text-muted">{p}</p>)}
          <dl className="mt-8 border-t border-line">
            {about.facts.map((f) => (
              <div key={f.label} className="grid grid-cols-[7rem_1fr] gap-4 border-b border-line py-3 text-sm">
                <dt className="label self-center">{f.label}</dt><dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
        <Reveal className="mx-auto w-full max-w-sm self-start border border-line-strong bg-surface p-2">
          <Img src="images/about.webp" alt="Magdy smiling, leaning on a wall" width="460" height="575" className="aspect-[4/5] w-full object-cover" />
        </Reveal>
      </div>
    </Section>
  );
}
