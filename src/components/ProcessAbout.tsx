import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Reveal, SectionHeading, Icon } from "./shared";

const steps = [
  { n: "01", title: "Discover", desc: "We listen, understand your goals, and define scope, timeline and a clear quote." },
  { n: "02", title: "Design", desc: "Wireframes and visual design you can review and approve before we write code." },
  { n: "03", title: "Build", desc: "Agile development with regular demos, so you see progress every step of the way." },
  { n: "04", title: "Launch & Support", desc: "We deploy, train your team and stay on for maintenance and improvements." },
];

export function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.7", "end 0.6"] });
  const line = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="process" className="py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-5">
        <Reveal>
          <SectionHeading
            eyebrow="How we work"
            title={<>A simple, transparent <span className="text-gradient">process</span></>}
            desc="No jargon, no surprises. You always know what's happening and what's next."
          />
        </Reveal>

        <div ref={ref} className="relative mt-16">
          <div className="absolute bottom-0 left-5 top-0 w-px bg-lilac-200 md:left-1/2" />
          <motion.div
            style={{ scaleY: line }}
            className="absolute bottom-0 left-5 top-0 w-0.5 origin-top bg-gradient-to-b from-lilac-600 to-fuchsia-400 md:left-1/2"
          />
          <ul className="space-y-12">
            {steps.map((s, i) => (
              <li key={s.n} className="relative md:grid md:grid-cols-2 md:gap-16">
                <span className="absolute left-5 top-6 z-10 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full border-4 border-lilac-50 bg-lilac-600 shadow-[0_0_0_4px_rgba(154,108,240,0.25)] md:left-1/2" />
                <motion.div
                  initial={{ opacity: 0, x: i % 2 ? 60 : -60 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
                  className={`ml-12 rounded-2xl border border-lilac-200 bg-white p-7 shadow-lg shadow-lilac-500/10 md:ml-0 ${
                    i % 2 ? "md:col-start-2" : "md:col-start-1"
                  }`}
                >
                  <span className="font-display text-4xl font-bold text-gradient">{s.n}</span>
                  <h3 className="mt-3 font-display text-xl font-semibold text-ink">{s.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink/65">{s.desc}</p>
                </motion.div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="border-y border-lilac-200 bg-gradient-to-br from-lilac-100 via-lilac-50 to-white py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 lg:grid-cols-2">
        <Reveal>
          <div className="relative mx-auto aspect-square w-full max-w-sm">
            <div className="absolute inset-0 rotate-6 rounded-3xl bg-gradient-to-br from-lilac-500 to-fuchsia-300 opacity-70 blur-sm" />
            <div className="relative flex h-full flex-col items-center justify-center rounded-3xl border border-lilac-200 bg-white p-8 text-center shadow-xl shadow-lilac-500/20">
              <div className="flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-lilac-600 to-fuchsia-400 font-display text-4xl font-bold text-white shadow-xl shadow-lilac-500/40">
                AK
              </div>
              <h3 className="mt-6 font-display text-2xl font-bold text-ink">Ayush Karanjawane</h3>
              <p className="mt-1 text-sm font-semibold text-lilac-600">Founder &amp; CEO</p>
              <p className="mt-1 text-sm text-ink/50">Ritwa Tech LLP</p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-lilac-600">
            <span className="h-px w-6 bg-lilac-600" /> About us
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            A startup that treats your product like our own.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-ink/65">
            Ritwa Tech LLP was founded by Ayush Karanjawane with a simple belief: businesses of every size deserve
            high-quality software without enterprise complexity or cost.
          </p>
          <p className="mt-4 leading-relaxed text-ink/65">
            We're a lean team, which means you work directly with the people building your product — fast decisions,
            honest communication and work we're proud to put our name on.
          </p>
          <ul className="mt-7 grid gap-3 sm:grid-cols-2">
            {["Founder-led, hands-on delivery", "Modern, maintainable tech stack", "Transparent pricing & timelines", "Support after launch"].map((t) => (
              <li key={t} className="flex items-start gap-2.5 text-ink/80">
                <Icon.Check className="mt-0.5 h-5 w-5 shrink-0 text-lilac-600" />
                {t}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
