import { useState } from "react";
import { graduationProject as gp, certificates, labWork, labNote, designSamples, designTools, designNote } from "@/data/site";
import { Section, SectionHead, Reveal, Img, Tag, Lightbox } from "@/components/ui";

export default function Electrical() {
  const [box, setBox] = useState(null);
  return (
    <Section id="electrical">
      <SectionHead index="03" label="Electrical engineering" title="Power electronics, drives, control and design"
        intro="The graduation project, the training behind it, and the drawings from my design diploma." />

      <div id="graduation-project" className="mb-20">
        <Reveal className="mb-8 grid gap-8 lg:grid-cols-[1fr_1fr]">
          <div>
            <p className="label mb-3 flex flex-wrap gap-x-3">{gp.meta.map((m, i) => <span key={m} className={i ? "text-accent" : ""}>{m}</span>)}</p>
            <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">{gp.title}</h3>
            {gp.paragraphs.map((t) => <p key={t} className="mt-4 leading-relaxed text-muted">{t}</p>)}
          </div>
          <ol className="space-y-px border border-line bg-line self-start">
            {gp.steps.map((s, i) => (
              <li key={s} className="flex gap-4 bg-bg p-4 text-sm">
                <span className="font-mono text-accent">0{i + 1}</span><span className="text-muted">{s}</span>
              </li>
            ))}
          </ol>
        </Reveal>
        <div className="grid grid-cols-2 items-start gap-3 sm:gap-5 lg:grid-cols-4">
          {gp.gallery.map((g) => (
            <Reveal key={g.src} className={`border border-line bg-surface p-2 ${g.wide ? "col-span-2" : ""}`}>
              <Img src={g.src} alt={g.alt} className={`w-full ${g.ratio ? "bg-white object-contain" : g.wide ? "aspect-[2/1] object-cover" : "aspect-[3/4] object-cover"}`} style={g.ratio ? { aspectRatio: g.ratio } : undefined} />
              <p className="mt-2 text-xs leading-snug text-muted">{g.caption}</p>
            </Reveal>
          ))}
        </div>
      </div>

      <div id="certificates" className="mb-20">
        <p className="label mb-6">Certificates</p>
        <div className="grid gap-5 sm:grid-cols-2">
          {certificates.map((c) => (
            <Reveal key={c.title} className="border border-line bg-surface">
              <button onClick={() => setBox({ title: c.title, image: c.image })} className="block w-full border-b border-line bg-white p-2" aria-label={`Enlarge ${c.title} certificate`}>
                <Img src={c.image} alt={`${c.title} certificate`} className="aspect-[4/3] w-full object-contain" />
              </button>
              <div className="p-5">
                <h4 className="font-semibold tracking-tight">{c.title}</h4>
                <p className="mt-1 text-sm text-muted">{c.issuer}</p>
                <p className="mt-3 font-mono text-xs text-muted">{c.dates} · {c.duration}</p>
                <p className="mt-1 font-mono text-xs text-accent">{c.grade}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <div id="lab-work" className="mb-20">
        <p className="label mb-3">Bench and lab work</p>
        <p className="mb-6 max-w-2xl text-sm leading-relaxed text-muted">{labNote}</p>
        <div className="grid grid-cols-2 items-start gap-3 sm:gap-5 lg:grid-cols-3">
          {labWork.map((w) => (
            <Reveal key={w.image} className={`border border-line bg-surface p-2 ${w.span ? "col-span-2" : ""}`}>
              <button onClick={() => setBox({ title: w.title, image: w.image })} className="block w-full" aria-label={`Enlarge ${w.title}`}>
                <Img src={w.image} alt={w.title} className={`w-full object-cover ${w.span ? "aspect-[16/10]" : "aspect-[4/5]"}`} />
              </button>
              <p className="label mt-2 px-1">{w.title}</p>
              <p className="px-1 pb-1 pt-1 text-xs leading-snug text-muted">{w.caption}</p>
            </Reveal>
          ))}
        </div>
      </div>

      <div id="design-samples">
        <p className="label mb-3">Design samples</p>
        <p className="mb-6 max-w-2xl text-sm leading-relaxed text-muted">{designNote}</p>
        <div className="mb-6 flex flex-wrap gap-2">{designTools.map((t) => <Tag key={t}>{t}</Tag>)}</div>
        <div className="grid gap-5 sm:grid-cols-2">
          {designSamples.map((d, i) => (
            <Reveal key={d.title} className={`border border-line bg-surface p-2 ${i === 0 ? "sm:col-span-2" : ""}`}>
              <button onClick={() => setBox(d)} className="block w-full" aria-label={`Enlarge ${d.title}`}>
                <Img src={d.image} alt={`AutoCAD ${d.title}`} className="w-full" />
              </button>
              <p className="label p-2">{d.title}</p>
            </Reveal>
          ))}
        </div>
      </div>
      <Lightbox item={box} onClose={() => setBox(null)} />
    </Section>
  );
}
