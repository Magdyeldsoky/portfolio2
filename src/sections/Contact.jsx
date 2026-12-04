import { useState } from "react";
import emailjs from "@emailjs/browser";
import { profile, contact, asset } from "@/data/site";
import { Section, SectionHead, Reveal, Icon } from "@/components/ui";

const env = import.meta.env;
const formReady = env.VITE_APP_EMAILJS_SERVICE_ID && env.VITE_APP_EMAILJS_TEMPLATE_ID && env.VITE_APP_EMAILJS_PUBLIC_KEY;

function Form() {
  const [state, setState] = useState("idle");
  const submit = async (e) => {
    e.preventDefault();
    setState("sending");
    try {
      await emailjs.sendForm(env.VITE_APP_EMAILJS_SERVICE_ID, env.VITE_APP_EMAILJS_TEMPLATE_ID, e.target, env.VITE_APP_EMAILJS_PUBLIC_KEY);
      setState("sent");
      e.target.reset();
    } catch {
      setState("error");
    }
  };
  const field = "w-full border-b border-line-strong bg-transparent py-3 outline-none focus:border-accent";
  return (
    <form onSubmit={submit} className="space-y-6 border border-line bg-surface p-6">
      {[["name", "Name", "text"], ["email", "Email", "email"]].map(([n, l, t]) => (
        <label key={n} className="block"><span className="label">{l}</span><input name={n} type={t} required className={field} /></label>
      ))}
      <label className="block"><span className="label">Message</span><textarea name="message" rows="3" required className={`${field} resize-none`} /></label>
      <button disabled={state === "sending"} className="w-full rounded-sm bg-accent py-3 font-mono text-xs uppercase tracking-widest text-white disabled:opacity-60">
        {state === "sending" ? "Sending..." : "Send message"}
      </button>
      {state === "sent" && <p className="text-sm text-accent">Message sent. Thank you.</p>}
      {state === "error" && <p className="text-sm text-red-500">Could not send. Please email me directly.</p>}
    </form>
  );
}

export default function Contact() {
  return (
    <Section id="contact">
      <SectionHead index="06" label="Contact" title="Open to freelance work" intro={contact.lead} />
      <div className={`grid gap-8 ${formReady ? "lg:grid-cols-2" : "grid-cols-[minmax(0,1fr)]"}`}>
        <Reveal className="min-w-0">
          <ul className="border-t border-line">
            {contact.links.map((l) => (
              <li key={l.label} className="border-b border-line">
                <a href={l.href} {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="flex items-center gap-4 py-4 hover:text-accent">
                  <Icon name={l.icon} />
                  <span className="label w-20">{l.label}</span>
                  <span className="min-w-0 flex-1 truncate text-sm">{l.value}</span>
                  <Icon name="arrow" className="h-4 w-4" />
                </a>
              </li>
            ))}
          </ul>
          <a href={asset(profile.cv)} download className="mt-6 inline-flex items-center gap-2 rounded-sm bg-accent px-5 py-3 font-mono text-xs uppercase tracking-widest text-white">
            <Icon name="download" className="h-4 w-4" /> Download CV
          </a>
        </Reveal>
        {formReady && <Reveal className="min-w-0"><Form /></Reveal>}
      </div>
    </Section>
  );
}
