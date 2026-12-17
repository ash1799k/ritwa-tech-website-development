import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { cn } from "../utils/cn";

type Tok = [string, string];
const code: Tok[][] = [
  [["// Auto-qualify every new lead, 24/7", "text-lilac-300/50"]],
  [["import ", "text-fuchsia-300"], ["{ crm, mail, slack } ", "text-lilac-100"], ["from ", "text-fuchsia-300"], ["'@ritwa/automations'", "text-amber-200"], [";", "text-white"]],
  [["", ""]],
  [["export async function ", "text-fuchsia-300"], ["onNewLead", "text-sky-300"], ["(lead", "text-lilac-100"], [": ", "text-white"], ["Lead", "text-emerald-300"], [") {", "text-white"]],
  [["  const ", "text-fuchsia-300"], ["score ", "text-lilac-100"], ["= ", "text-white"], ["await ", "text-fuchsia-300"], ["rank", "text-sky-300"], ["(lead);", "text-white"]],
  [["  await ", "text-fuchsia-300"], ["crm", "text-lilac-100"], [".", "text-white"], ["upsert", "text-sky-300"], ["({ ...lead, score });", "text-white"]],
  [["", ""]],
  [["  if ", "text-fuchsia-300"], ["(score ", "text-white"], ["> ", "text-fuchsia-300"], ["80", "text-amber-200"], [") {", "text-white"]],
  [["    await ", "text-fuchsia-300"], ["slack", "text-lilac-100"], [".", "text-white"], ["notify", "text-sky-300"], ["('#sales', `🔥 Hot lead: ${lead.name}`);", "text-amber-200"]],
  [["  }", "text-white"]],
  [["  await ", "text-fuchsia-300"], ["mail", "text-lilac-100"], [".", "text-white"], ["sendWelcome", "text-sky-300"], ["(lead.email);", "text-white"]],
  [["}", "text-white"]],
];
const total = code.reduce((n, l) => n + l.reduce((m, [t]) => m + t.length, 0), 0);

const stages = [
  { title: "Plan", desc: "Scope, architecture & a clear quote" },
  { title: "Design", desc: "Interfaces you approve before we code" },
  { title: "Code", desc: "Clean, typed, maintainable engineering" },
  { title: "Test", desc: "Automated checks on every change" },
  { title: "Ship", desc: "Deployed, monitored and supported" },
];

export default function CodeScroll() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [view, setView] = useState({ count: 0, stage: 0, shipped: false });
  const viewRef = useRef(view);
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const typed = Math.min(1, Math.max(0, (p - 0.08) / 0.6));
    const next = {
      count: Math.floor(typed * total),
      stage: Math.min(stages.length - 1, Math.floor(p * stages.length * 0.999)),
      shipped: p > 0.82,
    };
    const current = viewRef.current;
    if (next.count === current.count && next.stage === current.stage && next.shipped === current.shipped) return;
    viewRef.current = next;
    setView(next);
  });

  const { count, stage, shipped } = view;
  const barScale = useTransform(scrollYProgress, [0.05, 0.9], [0, 1]);

  let remaining = count;

  return (
    <section id="build" ref={ref} className="relative h-[340vh] bg-night">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-lilac-600/30 blur-[120px]" />
        <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-fuchsia-500/20 blur-[120px]" />

        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 px-5 pt-16 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="inline-flex items-center gap-2 font-mono text-sm uppercase tracking-[0.2em] text-lilac-300">
              <span className="h-px w-6 bg-lilac-300" /> how we craft
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-white sm:text-5xl">
              Watch an idea become <span className="text-gradient-light">production code.</span>
            </h2>

            <div className="relative mt-8 hidden gap-0 sm:block">
              <div className="absolute bottom-3 left-[11px] top-3 w-px bg-white/10" />
              <motion.div
                style={{ scaleY: barScale }}
                className="absolute bottom-3 left-[11px] top-3 w-px origin-top bg-gradient-to-b from-lilac-400 to-fuchsia-400"
              />
              <ul className="space-y-4">
                {stages.map((s, i) => (
                  <li key={s.title} className="relative flex items-start gap-4">
                    <span
                      className={cn(
                        "relative z-10 mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-[10px] font-bold transition-all duration-300",
                        i <= stage
                          ? "border-lilac-300 bg-lilac-400 text-night shadow-[0_0_18px_rgba(179,146,247,0.8)]"
                          : "border-white/20 bg-night text-white/40"
                      )}
                    >
                      {i + 1}
                    </span>
                    <div className={cn("transition-opacity duration-300", i <= stage ? "opacity-100" : "opacity-35")}>
                      <p className="font-display text-lg font-semibold text-white">{s.title}</p>
                      <p className="text-sm text-lilac-200/70">{s.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <p className="mt-6 text-sm text-lilac-200/70 sm:hidden">
              Currently: <span className="font-semibold text-white">{stages[stage].title}</span> — {stages[stage].desc}
            </p>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-ink/90 shadow-2xl shadow-lilac-700/40 backdrop-blur">
              <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-3">
                <span className="h-3 w-3 rounded-full bg-rose-400" />
                <span className="h-3 w-3 rounded-full bg-amber-300" />
                <span className="h-3 w-3 rounded-full bg-emerald-400" />
                <span className="ml-3 rounded-md bg-white/5 px-3 py-0.5 font-mono text-[11px] text-lilac-200/60">
                  automations/onNewLead.ts
                </span>
              </div>
              <pre className="min-h-[300px] overflow-x-auto p-5 font-mono text-[11.5px] leading-6 sm:min-h-[320px] sm:text-[13px]">
                {code.map((line, li) => {
                  const out = line.map(([text, cls], ti) => {
                    const take = Math.max(0, Math.min(remaining, text.length));
                    remaining -= take;
                    return (
                      <span key={ti} className={cls}>
                        {text.slice(0, take)}
                      </span>
                    );
                  });
                  const hasMore = remaining <= 0 && count < total;
                  const showCursor = hasMore && line.reduce((n, [t]) => n + t.length, 0) >= 0 && li === activeLine(count);
                  return (
                    <div key={li} className="min-h-6 whitespace-pre">
                      <span className="mr-4 inline-block w-4 select-none text-right text-white/20">{li + 1}</span>
                      {out}
                      {showCursor && <span className="animate-blink inline-block h-4 w-2 translate-y-0.5 bg-lilac-300" />}
                    </div>
                  );
                })}
              </pre>
              <div className="flex items-center justify-between border-t border-white/10 px-4 py-2.5 font-mono text-[11px]">
                <span className="text-lilac-200/50">TypeScript · UTF-8</span>
                <span className={cn("transition-colors duration-500", shipped ? "text-emerald-400" : "text-amber-300")}>
                  {shipped ? "● deployed to production" : "● building…"}
                </span>
              </div>
            </div>

            <motion.div
              animate={{ opacity: shipped ? 1 : 0, y: shipped ? 0 : 20, scale: shipped ? 1 : 0.9 }}
              transition={{ type: "spring", stiffness: 200, damping: 18 }}
              className="absolute -bottom-6 right-2 rounded-xl bg-gradient-to-r from-emerald-400 to-teal-300 px-4 py-2.5 text-sm font-bold text-night shadow-xl shadow-emerald-500/30 sm:-right-4"
            >
              ✓ Shipped. Tests passing.
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** index of the line currently being typed */
function activeLine(count: number) {
  let acc = 0;
  for (let i = 0; i < code.length; i++) {
    const len = code[i].reduce((n, [t]) => n + t.length, 0);
    if (count <= acc + len) return i;
    acc += len;
  }
  return code.length - 1;
}
