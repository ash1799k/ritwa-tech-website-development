import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useViewportVisibility, VIDEOS } from "./shared";

/** Video starts as a rounded card and expands to full-bleed while you scroll. */
export default function VideoReveal() {
  const { ref, visible } = useViewportVisibility<HTMLElement>();
  const videoRef = useRef<HTMLVideoElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const scaleX = useTransform(scrollYProgress, [0, 0.55], [0.62, 1]);
  const scaleY = useTransform(scrollYProgress, [0, 0.55], [0.52, 1]);
  const radius = useTransform(scrollYProgress, [0, 0.55], [36, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.15, 1]);
  const labelOpacity = useTransform(scrollYProgress, [0.5, 0.7], [0, 1]);
  const labelY = useTransform(scrollYProgress, [0.5, 0.7], [40, 0]);
  const hintOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (visible) video.play().catch(() => {});
    else video.pause();
  }, [visible]);

  return (
    <section ref={ref} className="relative h-[260vh]" aria-label="Showreel">
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden bg-lilac-50">
        <motion.div
          style={{ scaleX, scaleY, borderRadius: radius }}
          className="relative h-full w-full origin-center overflow-hidden bg-night shadow-2xl shadow-lilac-700/30"
        >
          <motion.video
            ref={videoRef}
            style={{ scale }}
            className="absolute inset-0 h-full w-full object-cover"
            src={visible ? VIDEOS.coding.src : undefined}
            poster={VIDEOS.coding.poster}
            autoPlay={visible}
            muted
            loop
            playsInline
            preload={visible ? "auto" : "none"}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-night via-lilac-800/50 to-lilac-600/30 mix-blend-multiply" />
          <div className="absolute inset-0 bg-night/30" />

          <motion.div
            style={{ opacity: hintOpacity }}
            className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center text-xs font-medium uppercase tracking-[0.25em] text-white/80"
          >
            Scroll
            <span className="mx-auto mt-2 block h-8 w-px animate-pulse bg-white/70" />
          </motion.div>

          <motion.div
            style={{ opacity: labelOpacity, y: labelY }}
            className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
          >
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-lilac-300 sm:text-sm">// no templates. no shortcuts.</p>
            <h2 className="mt-4 max-w-4xl font-display text-4xl font-bold leading-[1.05] text-white sm:text-6xl lg:text-7xl">
              Real engineers.
              <br />
              <span className="text-gradient-light">Real code.</span> Real results.
            </h2>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
