import { useEffect, useRef, useState, type FormEvent } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { CONTACT, Icon, Logo, Reveal, SectionHeading, useViewportVisibility, VIDEOS } from "./shared";

const types = ["Custom Software", "Website", "Portfolio Website", "SaaS Product", "Automation", "Something else"];

/** Full-bleed video call-to-action with parallax */
export function VideoCTA() {
  const { ref, visible } = useViewportVisibility<HTMLElement>();
  const videoRef = useRef<HTMLVideoElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  const textY = useTransform(scrollYProgress, [0, 1], [60, -60]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (visible) video.play().catch(() => {});
    else video.pause();
  }, [visible]);

  return (
    <section ref={ref} className="relative flex min-h-[85vh] items-center justify-center overflow-hidden bg-night">
      <motion.video
        ref={videoRef}
        style={{ y, scale: 1.25 }}
        className="absolute inset-0 h-full w-full object-cover"
        src={visible ? VIDEOS.neon.src : undefined}
        poster={VIDEOS.neon.poster}
        autoPlay={visible}
        muted
        loop
        playsInline
        preload={visible ? "auto" : "none"}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-night via-lilac-800/50 to-night opacity-90" />
      <div className="absolute inset-0 bg-lilac-600/25 mix-blend-color" />

      <motion.div style={{ y: textY }} className="relative z-10 mx-auto max-w-4xl px-5 text-center">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-lilac-300 sm:text-sm">// ready when you are</p>
        <h2 className="mt-5 font-display text-4xl font-bold leading-[1.05] text-white sm:text-6xl lg:text-7xl">
          Let's build something <span className="text-gradient-light">insanely good.</span>
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-lg text-lilac-100/80">
          Share your idea. We'll reply within one business day with a plan, timeline and a clear quote.
        </p>
        <a
          href="#contact"
          className="group mt-9 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-semibold text-ink shadow-xl shadow-lilac-500/40 transition hover:bg-lilac-200"
        >
          Start your project
          <Icon.Arrow className="h-4 w-4 transition group-hover:translate-x-1" />
        </a>
      </motion.div>
    </section>
  );
}

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", type: types[0], message: "" });
  const [sent, setSent] = useState(false);

  const set = (k: keyof typeof form) => (e: { target: { value: string } }) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`New ${form.type} inquiry from ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nInterested in: ${form.type}\n\n${form.message}`
    );
    window.location.href = `mailto:${CONTACT.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  const field =
    "w-full rounded-xl border border-lilac-200 bg-lilac-50 px-4 py-3 text-sm text-ink placeholder:text-ink/35 outline-none transition focus:border-lilac-500 focus:bg-white focus:ring-4 focus:ring-lilac-300/40";

  return (
    <section id="contact" className="relative overflow-hidden py-24 sm:py-32">
      <div className="absolute left-1/2 top-0 h-80 w-[600px] -translate-x-1/2 rounded-full bg-lilac-300/50 blur-[120px]" />
      <div className="relative mx-auto max-w-6xl px-5">
        <Reveal>
          <SectionHeading
            eyebrow="Contact"
            title={<>Tell us about <span className="text-gradient">your project</span></>}
            desc="A few details are enough to get started. No pressure, no sales pitch."
          />
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <div className="h-full rounded-2xl bg-gradient-to-br from-ink via-lilac-800 to-lilac-700 p-8 text-white shadow-xl shadow-lilac-500/20">
              <h3 className="font-display text-xl font-semibold">Reach us directly</h3>
              <ul className="mt-6 space-y-5">
                <li className="flex items-center gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-lilac-200">
                    <Icon.Mail className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs text-lilac-200/60">Email</p>
                    <a href={`mailto:${CONTACT.email}`} className="font-medium hover:text-lilac-200">
                      {CONTACT.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-center gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-lilac-200">
                    <Icon.Phone className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs text-lilac-200/60">Phone</p>
                    <a href={`tel:${CONTACT.phone}`} className="font-medium hover:text-lilac-200">
                      {CONTACT.phone}
                    </a>
                  </div>
                </li>
                <li className="flex items-center gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-lilac-200">
                    <Icon.Pin className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs text-lilac-200/60">Based in</p>
                    <p className="font-medium">{CONTACT.location}</p>
                  </div>
                </li>
              </ul>
              <div className="mt-8 border-t border-white/15 pt-6 text-sm text-lilac-100/70">
                <p className="font-medium text-white">Ayush Karanjawane</p>
                <p>Founder &amp; CEO, Ritwa Tech LLP</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <form onSubmit={submit} className="space-y-4 rounded-2xl border border-lilac-200 bg-white p-8 shadow-xl shadow-lilac-500/10">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-sm font-medium text-ink/80">Your name</span>
                  <input required className={field} placeholder="Jane Doe" value={form.name} onChange={set("name")} />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-sm font-medium text-ink/80">Email</span>
                  <input required type="email" className={field} placeholder="jane@company.com" value={form.email} onChange={set("email")} />
                </label>
              </div>
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium text-ink/80">I'm interested in</span>
                <select className={field} value={form.type} onChange={set("type")}>
                  {types.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium text-ink/80">Project details</span>
                <textarea required rows={5} className={field} placeholder="Tell us what you want to build…" value={form.message} onChange={set("message")} />
              </label>
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-lilac-600 to-fuchsia-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-lilac-500/30 transition hover:shadow-lilac-500/60"
              >
                Send message <Icon.Arrow className="h-4 w-4" />
              </button>
              {sent && (
                <p className="text-center text-sm text-emerald-600">
                  Opening your email app… if nothing happens, write to {CONTACT.email}.
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-night py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-5 text-sm text-lilac-200/60 md:flex-row">
        <Logo dark />
        <p>© {new Date().getFullYear()} Ritwa Tech LLP. All rights reserved.</p>
        <div className="flex flex-col items-center gap-1 md:items-end">
          <a className="transition hover:text-white" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          <a className="transition hover:text-white" href={`tel:${CONTACT.phone}`}>{CONTACT.phone}</a>
        </div>
        <a href="#top" className="hover:text-white">Back to top ↑</a>
      </div>
    </footer>
  );
}
