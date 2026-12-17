import { useEffect, useState } from "react";
import { Icon, Logo } from "./shared";
import { cn } from "../utils/cn";

const links = [
  { href: "#services", label: "Services" },
  { href: "#build", label: "Craft" },
  { href: "#portfolio", label: "Portfolio" },
  { href: "#testimonials", label: "Reviews" },
  { href: "#about", label: "About" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-1 z-50 transition-all duration-300",
        scrolled || open ? "px-3 pt-2" : "px-0"
      )}
    >
      <div
        className={cn(
          "mx-auto max-w-6xl transition-all duration-300",
          scrolled || open
            ? "rounded-2xl border border-lilac-200 bg-white/75 shadow-lg shadow-lilac-500/10 backdrop-blur-xl"
            : "bg-transparent"
        )}
      >
        <nav className="flex h-16 items-center justify-between px-5">
          <a href="#top" aria-label="Ritwa Tech LLP home">
            <Logo />
          </a>

          <ul className="hidden items-center gap-8 md:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-sm font-medium text-ink/70 transition hover:text-lilac-600">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#contact"
            className="hidden rounded-full bg-ink px-5 py-2 text-sm font-semibold text-white transition hover:bg-lilac-600 md:inline-block"
          >
            Start a project
          </a>

          <button
            className="rounded-lg p-2 text-ink md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <Icon.Close className="h-6 w-6" /> : <Icon.Menu className="h-6 w-6" />}
          </button>
        </nav>

        {open && (
          <div className="border-t border-lilac-200 px-5 pb-5 pt-3 md:hidden">
            <ul className="space-y-1">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-lg px-3 py-3 text-base font-medium text-ink hover:bg-lilac-100"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-3 block rounded-full bg-ink px-5 py-3 text-center text-sm font-semibold text-white"
            >
              Start a project
            </a>
          </div>
        )}
      </div>
    </header>
  );
}
