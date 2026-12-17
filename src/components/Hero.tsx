import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import { Icon } from "./shared";

/* ---------- Live typing terminal ---------- */

type Tok = [string, string];
const script: Tok[][] = [
  [["$ ", "text-lilac-400"], ["ritwa init client-project", "text-white"]],
  [["✔ ", "text-emerald-400"], ["scaffolding architecture…", "text-lilac-200/70"]],
  [["const ", "text-fuchsia-300"], ["app ", "text-lilac-200"], ["= ", "text-white"], ["build", "text-sky-300"], ["({", "text-white"]],
  [["  idea", "text-lilac-200"], [": ", "text-white"], ["'your vision'", "text-amber-200"], [",", "text-white"]],
  [["  stack", "text-lilac-200"], [": ", "text-white"], ["['React','Node','Cloud']", "text-amber-200"], [",", "text-white"]],
  [["  automate", "text-lilac-200"], [": ", "text-white"], ["true", "text-fuchsia-300"], [",", "text-white"]],
  [["});", "text-white"]],
  [["$ ", "text-lilac-400"], ["ritwa deploy --prod", "text-white"]],
  [["🚀 ", ""], ["Live in production. Zero downtime.", "text-emerald-300"]],
];
const total = script.reduce((n, l) => n + l.reduce((m, [t]) => m + t.length, 0), 0);

function Terminal() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let i = 0;
    let hold = 0;
    const id = setInterval(() => {
      if (i >= total) {
        hold++;
        if (hold > 70) {
          i = 0;
          hold = 0;
          setCount(0);
        }
        return;
      }
      i += 1;
      setCount(i);
    }, 38);
    return () => clearInterval(id);
  }, []);

  let remaining = count;
  return (
    <div className="terminal-window overflow-hidden rounded-2xl border border-white/10 bg-night shadow-2xl shadow-lilac-700/40">
      <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-rose-400" />
        <span className="h-3 w-3 rounded-full bg-amber-300" />
        <span className="h-3 w-3 rounded-full bg-emerald-400" />
        <span className="ml-3 font-mono text-[11px] text-lilac-200/50">ritwa-tech — zsh</span>
      </div>
      <pre className="min-h-[300px] whitespace-pre-wrap p-5 font-mono text-[12.5px] leading-6 sm:text-[13px]">
        {script.map((line, li) => {
          if (remaining <= 0) return null;
          const out = line.map(([text, cls], ti) => {
            const take = Math.min(remaining, text.length);
            remaining -= take;
            return (
              <span key={ti} className={cls}>
                {text.slice(0, take)}
              </span>
            );
          });
          const isLast = remaining <= 0;
          return (
            <div key={li}>
              {out}
              {isLast && <span className="animate-blink ml-0.5 inline-block h-4 w-2 translate-y-0.5 bg-lilac-300" />}
            </div>
          );
        })}
      </pre>
    </div>
  );
}

/* ---------- Hero ---------- */

const headline = ["We engineer", "software that", "feels like magic."];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const tiltXValue = useMotionValue(0);
  const tiltYValue = useMotionValue(0);
  const tiltX = useSpring(tiltXValue, { stiffness: 180, damping: 20, mass: 0.45 });
  const tiltY = useSpring(tiltYValue, { stiffness: 180, damping: 20, mass: 0.45 });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yBlobA = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const yBlobB = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const yRight = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} id="top" className="relative overflow-hidden pb-24 pt-32 sm:pt-40">
      <div className="grid-bg absolute inset-0" />
      <motion.div
        style={{ y: yBlobA }}
        className="absolute -left-24 top-10 h-[420px] w-[420px] rounded-full bg-lilac-300/60 blur-[110px]"
      />
      <motion.div
        style={{ y: yBlobB }}
        className="absolute -right-24 top-32 h-[460px] w-[460px] rounded-full bg-fuchsia-300/40 blur-[120px]"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 lg:grid-cols-[1.1fr_1fr]">
        <motion.div style={{ opacity: fade }}>
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-lilac-300 bg-white/70 px-3.5 py-1.5 text-xs font-semibold text-lilac-700 backdrop-blur"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Now taking on new projects
          </motion.span>

          <h1 className="mt-6 font-display text-[2.6rem] font-bold leading-[1.02] tracking-tight text-ink sm:text-6xl lg:text-[4.4rem]">
            {headline.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-1">
                <motion.span
                  className={i === 2 ? "text-gradient hero-shimmer block" : "block"}
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.8, delay: 0.15 + i * 0.14, ease: [0.2, 0.7, 0.2, 1] }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-ink/65"
          >
            <strong className="font-semibold text-ink">Ritwa Tech LLP</strong> builds custom software, blazing-fast
            websites, standout portfolios, SaaS products and workflow automations — hand-coded, never templated.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.85 }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-lilac-600 to-fuchsia-500 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-lilac-500/30 transition hover:shadow-lilac-500/60"
            >
              Get a free consultation
              <Icon.Arrow className="h-4 w-4 transition group-hover:translate-x-1" />
            </a>
            <a
              href="#portfolio"
              className="inline-flex items-center rounded-full border border-lilac-300 bg-white/60 px-7 py-3.5 text-sm font-semibold text-ink backdrop-blur transition hover:bg-white"
            >
              See what we build
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          style={{ y: yRight }}
          initial={{ opacity: 0, scale: 0.94, rotate: 2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.2, 0.7, 0.2, 1] }}
          className="relative mx-auto w-full max-w-lg"
        >
          <div className="orbit-ring" aria-hidden="true" />
          <div className="orbit-ring orbit-ring-inner" aria-hidden="true" />
          <div className="animate-float">
            <motion.div
              style={{ rotateX: tiltX, rotateY: tiltY, transformPerspective: 1000, transformStyle: "preserve-3d" }}
              onPointerMove={(event) => {
                if (event.pointerType !== "mouse") return;
                const rect = event.currentTarget.getBoundingClientRect();
                const x = (event.clientX - rect.left) / rect.width - 0.5;
                const y = (event.clientY - rect.top) / rect.height - 0.5;
                tiltYValue.set(x * 10);
                tiltXValue.set(-y * 8);
              }}
              onPointerLeave={() => {
                tiltXValue.set(0);
                tiltYValue.set(0);
              }}
              className="relative z-10 cursor-pointer [transform-style:preserve-3d]"
            >
              <Terminal />
            </motion.div>
          </div>
          {/* floating chips */}
          <div className="animate-float-slow absolute -left-5 -top-6 hidden rounded-xl border border-lilac-200 bg-white px-3.5 py-2 text-xs font-semibold text-lilac-700 shadow-xl shadow-lilac-500/20 sm:block">
            ⚡ Fast by design
          </div>
          <div className="animate-float absolute -bottom-5 -right-3 hidden rounded-xl border border-lilac-200 bg-white px-3.5 py-2 text-xs font-semibold text-emerald-600 shadow-xl shadow-lilac-500/20 sm:block">
            ● Build passing
          </div>
        </motion.div>
      </div>
    </section>
  );
}
