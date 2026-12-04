import { profile, asset } from "@/data/site";
import SineWave from "@/components/SineWave";
import { Icon } from "@/components/ui";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24">
      <div className="bp-grid bp-grid-fade pointer-events-none absolute inset-0" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="label mb-6 flex items-center gap-3">
            <span className="inline-block h-2 w-2 rounded-full bg-accent" />
            {profile.hero.eyebrow}
          </p>
          <h1 className="text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">
            Magdy Mohamed
            <br />
            El-Dsoky<span className="text-accent">.</span>
          </h1>
          <p className="mt-5 font-mono text-xs uppercase leading-relaxed tracking-widest text-accent sm:text-sm">
            Electrical &amp; computer engineering student
            <br className="hidden sm:block" /> Motor drives &amp; control · Web developer
          </p>
          <p className="mt-6 max-w-xl leading-relaxed text-muted">{profile.hero.statement}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="rounded-sm bg-accent px-5 py-3 font-mono text-xs uppercase tracking-widest text-white hover:opacity-90">
              View projects
            </a>
            <a href={asset(profile.cv)} download className="inline-flex items-center gap-2 rounded-sm border border-line-strong px-5 py-3 font-mono text-xs uppercase tracking-widest hover:border-accent hover:text-accent">
              <Icon name="download" className="h-4 w-4" /> Download CV
            </a>
          </div>
        </div>
        <div className="mx-auto w-full max-w-xs lg:max-w-none">
          <div className="relative border border-line-strong bg-surface p-2">
            <span className="absolute -left-px -top-px h-3 w-3 border-l-2 border-t-2 border-accent" />
            <span className="absolute -bottom-px -right-px h-3 w-3 border-b-2 border-r-2 border-accent" />
            <img src={asset("images/headshot.webp")} alt="Portrait of Magdy Mohamed El-Dsoky" width="640" height="788" className="aspect-[4/5] w-full object-cover" />
          </div>
          <p className="label mt-3 text-center">{profile.availability}</p>
        </div>
      </div>
      <div className="relative mx-auto mt-14 max-w-6xl px-5 sm:px-8">
        <div className="relative h-24 border-y border-line">
          <SineWave className="h-full w-full" />
          <span className="label absolute left-0 top-1 bg-bg pr-2">3-phase · 120° apart</span>
        </div>
      </div>
    </section>
  );
}
