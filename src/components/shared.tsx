import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useScroll } from "motion/react";
import { cn } from "../utils/cn";

// ✏️ Update these with your real details
export const CONTACT = {
  email: "ayushkaranjawane4141@gmail.com",
  phone: "7507993017",
  location: "India",
};

// 🎬 Videos (Pexels, free to use)
export const VIDEOS = {
  coding: {
    src: "https://videos.pexels.com/video-files/18382358/18382358-hd_1920_1080_25fps.mp4",
    poster:
      "https://images.pexels.com/videos/18382358/black-screen-computer-laptop-dell-hacker-18382358.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=630&w=1200",
  },
  neon: {
    src: "https://videos.pexels.com/video-files/31401976/13397910_1920_1080_30fps.mp4",
    poster:
      "https://images.pexels.com/videos/31401976/pexels-photo-31401976.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=630&w=1200",
  },
};

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return (
    <motion.div
      style={{ scaleX: scrollYProgress }}
      className="fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-gradient-to-r from-lilac-500 via-fuchsia-400 to-lilac-300"
    />
  );
}

export function useViewportVisibility<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { rootMargin: "200px 0px" }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return { ref, visible };
}

export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={cn("reveal", shown && "in", className)}
    >
      {children}
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  desc,
  center = true,
  dark = false,
}: {
  eyebrow: string;
  title: ReactNode;
  desc?: string;
  center?: boolean;
  dark?: boolean;
}) {
  return (
    <div className={cn("max-w-2xl", center && "mx-auto text-center")}>
      <p
        className={cn(
          "inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em]",
          dark ? "text-lilac-300" : "text-lilac-600"
        )}
      >
        <span className={cn("h-px w-6", dark ? "bg-lilac-300" : "bg-lilac-600")} />
        {eyebrow}
      </p>
      <h2
        className={cn(
          "mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl",
          dark ? "text-white" : "text-ink"
        )}
      >
        {title}
      </h2>
      {desc && (
        <p className={cn("mt-4 text-base leading-relaxed sm:text-lg", dark ? "text-lilac-200/70" : "text-ink/65")}>
          {desc}
        </p>
      )}
    </div>
  );
}

type IconProps = { className?: string };
const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export const Icon = {
  Code: ({ className }: IconProps) => (
    <svg {...base} className={className}><path d="m16 18 6-6-6-6" /><path d="m8 6-6 6 6 6" /><path d="m14 4-4 16" /></svg>
  ),
  Globe: ({ className }: IconProps) => (
    <svg {...base} className={className}><circle cx="12" cy="12" r="10" /><path d="M2 12h20" /><path d="M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20z" /></svg>
  ),
  Cloud: ({ className }: IconProps) => (
    <svg {...base} className={className}><path d="M17.5 19a4.5 4.5 0 1 0-1.4-8.78A6 6 0 1 0 6 17.5" /><path d="M6 19h11.5" /></svg>
  ),
  Bolt: ({ className }: IconProps) => (
    <svg {...base} className={className}><path d="M13 2 3 14h9l-1 8 10-12h-9z" /></svg>
  ),
  Layout: ({ className }: IconProps) => (
    <svg {...base} className={className}><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18" /><path d="M9 21V9" /></svg>
  ),
  Arrow: ({ className }: IconProps) => (
    <svg {...base} className={className}><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
  ),
  Check: ({ className }: IconProps) => (
    <svg {...base} className={className}><path d="M20 6 9 17l-5-5" /></svg>
  ),
  Mail: ({ className }: IconProps) => (
    <svg {...base} className={className}><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-10 6L2 7" /></svg>
  ),
  Phone: ({ className }: IconProps) => (
    <svg {...base} className={className}><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2Z" /></svg>
  ),
  Pin: ({ className }: IconProps) => (
    <svg {...base} className={className}><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>
  ),
  Menu: ({ className }: IconProps) => (
    <svg {...base} className={className}><path d="M4 6h16M4 12h16M4 18h16" /></svg>
  ),
  Close: ({ className }: IconProps) => (
    <svg {...base} className={className}><path d="M18 6 6 18M6 6l12 12" /></svg>
  ),
  Star: ({ className }: IconProps) => (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}><path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" /></svg>
  ),
};

export function Logo({ className, dark = false }: { className?: string; dark?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-lilac-600 to-fuchsia-400 font-display text-lg font-bold text-white shadow-lg shadow-lilac-500/30">
        R
      </span>
      <span className={cn("font-display text-lg font-bold tracking-tight", dark ? "text-white" : "text-ink")}>
        Ritwa Tech <span className={cn("font-medium", dark ? "text-lilac-300" : "text-lilac-600")}>LLP</span>
      </span>
    </span>
  );
}
