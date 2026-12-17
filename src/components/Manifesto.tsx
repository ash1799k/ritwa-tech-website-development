import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";

const text =
  "We are engineers first. Every line is hand-written, every pixel is intentional, and every workflow is built to keep running while you sleep.";

function Word({ children, range, progress }: { children: string; range: [number, number]; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  const y = useTransform(progress, range, [8, 0]);
  return (
    <motion.span style={{ opacity, y }} className="mr-[0.28em] inline-block">
      {children}
    </motion.span>
  );
}

export default function Manifesto() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.55"] });
  const words = text.split(" ");

  return (
    <section ref={ref} className="relative px-5 py-28 sm:py-40">
      <div className="mx-auto max-w-5xl">
        <p className="mb-6 font-mono text-sm uppercase tracking-[0.25em] text-lilac-600">// our philosophy</p>
        <p className="font-display text-3xl font-semibold leading-[1.2] tracking-tight text-ink sm:text-5xl lg:text-6xl">
          {words.map((w, i) => {
            const start = i / words.length;
            const end = start + 1 / words.length + 0.05;
            return (
              <Word key={i} range={[start, Math.min(end, 1)]} progress={scrollYProgress}>
                {w}
              </Word>
            );
          })}
        </p>
      </div>
    </section>
  );
}
