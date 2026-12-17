import { useRef, type ComponentType } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { Icon, Reveal, SectionHeading } from "./shared";
import { cn } from "../utils/cn";

type Service = {
  icon: ComponentType<{ className?: string }>;
  title: string;
  desc: string;
  points: string[];
  bg: string;
  dark?: boolean;
  badge?: string;
};

const services: Service[] = [
  {
    icon: Icon.Code,
    title: "Custom Software",
    desc: "Internal tools, dashboards, CRMs and ERPs tailored to your exact workflow — not forced into off-the-shelf software.",
    points: ["Web & admin apps", "APIs & integrations", "Ongoing support"],
    bg: "bg-white",
  },
  {
    icon: Icon.Globe,
    title: "Websites",
    desc: "Fast, responsive, SEO-ready business websites and landing pages that look sharp and turn visitors into customers.",
    points: ["Business & e-commerce", "Landing pages", "CMS you can edit"],
    bg: "bg-lilac-100",
  },
  {
    icon: Icon.Layout,
    title: "Portfolio Websites",
    desc: "Stand-out personal and company portfolios for freelancers, creators, agencies and professionals — showcase your work beautifully.",
    points: ["Project galleries & case studies", "Resume / CV pages", "Domain & hosting help"],
    bg: "bg-gradient-to-br from-ink via-lilac-800 to-lilac-700",
    dark: true,
    badge: "New",
  },
  {
    icon: Icon.Cloud,
    title: "SaaS Products",
    desc: "From MVP to scale: multi-tenant apps with authentication, subscriptions, billing and analytics built in.",
    points: ["MVP in weeks", "Subscriptions & payments", "Scalable cloud setup"],
    bg: "bg-lilac-200",
  },
  {
    icon: Icon.Bolt,
    title: "Automations",
    desc: "Eliminate repetitive work. We connect your tools and automate invoices, lead follow-ups, reports and more.",
    points: ["Workflow automation", "Tool & API integrations", "Notifications & reports"],
    bg: "bg-gradient-to-br from-lilac-300 to-fuchsia-200",
  },
];

function Card({
  s,
  i,
  progress,
}: {
  s: Service;
  i: number;
  progress: MotionValue<number>;
}) {
  const n = services.length;
  const scale = useTransform(progress, [i / n, 1], [1, 1 - (n - 1 - i) * 0.045]);
  return (
    <div className="sticky" style={{ top: 96 + i * 18 }}>
      <motion.article
        style={{ scale, transformOrigin: "top center" }}
        className={cn(
          "grid items-center gap-8 overflow-hidden rounded-[28px] border p-7 shadow-xl shadow-lilac-500/10 sm:p-10 md:grid-cols-[1.2fr_1fr]",
          s.bg,
          s.dark ? "border-lilac-500/40 text-white" : "border-lilac-200 text-ink"
        )}
      >
        <div>
          <div className="flex items-center gap-3">
            <span className={cn("font-mono text-sm font-semibold", s.dark ? "text-lilac-300" : "text-lilac-600")}>
              0{i + 1} / 0{n}
            </span>
            {s.badge && (
              <span className="rounded-full bg-lilac-300 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-ink">
                {s.badge}
              </span>
            )}
          </div>
          <h3 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">{s.title}</h3>
          <p className={cn("mt-3 max-w-md leading-relaxed", s.dark ? "text-lilac-100/80" : "text-ink/65")}>{s.desc}</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {s.points.map((p) => (
              <li
                key={p}
                className={cn(
                  "flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium sm:text-sm",
                  s.dark ? "bg-white/10 text-white" : "bg-ink/5 text-ink/80"
                )}
              >
                <Icon.Check className={cn("h-3.5 w-3.5", s.dark ? "text-lilac-300" : "text-lilac-600")} />
                {p}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative hidden h-52 items-center justify-center md:flex">
          <div
            className={cn(
              "absolute h-44 w-44 rounded-full blur-2xl",
              s.dark ? "bg-fuchsia-400/40" : "bg-lilac-400/40"
            )}
          />
          <motion.div
            whileHover={{ rotate: 8, scale: 1.08 }}
            className={cn(
              "relative flex h-36 w-36 items-center justify-center rounded-[2rem] shadow-2xl",
              s.dark ? "bg-white/10 text-white ring-1 ring-white/30" : "bg-white text-lilac-600 ring-1 ring-lilac-200"
            )}
          >
            <s.icon className="h-16 w-16" />
          </motion.div>
        </div>
      </motion.article>
    </div>
  );
}

export default function Services() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  return (
    <section id="services" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <SectionHeading
            eyebrow="What we do"
            title={
              <>
                Everything you need to <span className="text-gradient">go digital</span>
              </>
            }
            desc="One focused team covering design, development and automation — so you don't have to juggle multiple vendors."
          />
        </Reveal>

        <div ref={ref} className="mt-16 space-y-6 pb-4">
          {services.map((s, i) => (
            <Card key={s.title} s={s} i={i} progress={scrollYProgress} />
          ))}
        </div>

        <Reveal className="mt-12">
          <div className="flex flex-col items-center justify-between gap-4 rounded-2xl border border-dashed border-lilac-400 bg-white/50 p-7 text-center sm:flex-row sm:text-left">
            <div>
              <h3 className="font-display text-xl font-semibold text-ink">Have something else in mind?</h3>
              <p className="mt-1 text-ink/65">If it can be built with code, we can probably build it.</p>
            </div>
            <a href="#contact" className="inline-flex items-center gap-2 text-sm font-semibold text-lilac-600 hover:text-lilac-700">
              Let's talk <Icon.Arrow className="h-4 w-4" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
