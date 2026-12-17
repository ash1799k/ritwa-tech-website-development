import { useState, type ReactNode } from "react";
import { motion } from "motion/react";
import { Icon, Reveal, SectionHeading } from "./shared";
import { cn } from "../utils/cn";

type Category = "Portfolio Sites" | "Websites" | "SaaS" | "Automation";
const filters: ("All" | Category)[] = ["All", "Portfolio Sites", "Websites", "SaaS", "Automation"];

function Frame({ children, url }: { children: ReactNode; url: string }) {
  return (
    <div className="overflow-hidden rounded-xl border border-lilac-200 bg-night">
      <div className="flex items-center gap-1.5 border-b border-white/10 bg-white/[0.03] px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-rose-400/70" />
        <span className="h-2 w-2 rounded-full bg-amber-400/70" />
        <span className="h-2 w-2 rounded-full bg-emerald-400/70" />
        <span className="ml-2 truncate text-[10px] text-slate-500">{url}</span>
      </div>
      <div className="h-44 overflow-hidden">{children}</div>
    </div>
  );
}

/* ---------- Mini mockups ---------- */

function DesignerPortfolio() {
  return (
    <div className="h-full bg-gradient-to-br from-rose-950 via-ink to-ink p-4">
      <div className="flex items-center justify-between text-[9px] text-slate-400">
        <span className="font-bold text-white">alex.design</span>
        <span className="flex gap-3"><span>Work</span><span>About</span><span>Contact</span></span>
      </div>
      <p className="mt-4 font-display text-lg font-bold leading-tight text-white">
        Brand & product<br /><span className="text-rose-400">designer.</span>
      </p>
      <div className="mt-3 grid grid-cols-3 gap-2">
        <div className="h-16 rounded-md bg-gradient-to-br from-rose-400 to-orange-300" />
        <div className="h-16 rounded-md bg-gradient-to-br from-fuchsia-500 to-indigo-500" />
        <div className="h-16 rounded-md bg-gradient-to-br from-amber-300 to-rose-400" />
      </div>
    </div>
  );
}

function DeveloperPortfolio() {
  return (
    <div className="h-full bg-[#0a0f0d] p-4 font-mono text-[10px] leading-relaxed">
      <p className="text-slate-500">~/portfolio</p>
      <p className="mt-2 text-emerald-400">$ whoami</p>
      <p className="text-white">Full-stack developer</p>
      <p className="mt-2 text-emerald-400">$ ls projects/</p>
      <div className="mt-1 grid grid-cols-2 gap-1.5 text-slate-300">
        {["api-gateway", "chat-app", "ml-notes", "devtools"].map((p) => (
          <span key={p} className="rounded border border-emerald-400/20 bg-emerald-400/5 px-2 py-1.5">{p}/</span>
        ))}
      </div>
      <p className="mt-2 text-emerald-400">$ <span className="animate-pulse">▌</span></p>
    </div>
  );
}

function AgencyPortfolio() {
  return (
    <div className="h-full bg-gradient-to-b from-slate-100 to-white p-4 text-slate-900">
      <div className="flex items-center justify-between text-[9px]">
        <span className="font-bold">Studio North</span>
        <span className="rounded-full bg-slate-900 px-2 py-0.5 text-white">Hire us</span>
      </div>
      <p className="mt-3 font-display text-base font-bold leading-tight">We craft spaces people love.</p>
      <div className="mt-3 grid grid-cols-4 grid-rows-2 gap-1.5">
        <div className="col-span-2 row-span-2 h-[72px] rounded bg-gradient-to-br from-sky-300 to-indigo-400" />
        <div className="h-[34px] rounded bg-amber-200" />
        <div className="h-[34px] rounded bg-emerald-200" />
        <div className="h-[34px] rounded bg-rose-200" />
        <div className="h-[34px] rounded bg-violet-200" />
      </div>
    </div>
  );
}

function BusinessSite() {
  return (
    <div className="h-full bg-gradient-to-br from-sky-950 to-ink p-4">
      <div className="flex items-center justify-between text-[9px] text-slate-300">
        <span className="font-bold text-white">PureCafe</span>
        <span className="flex gap-3"><span>Menu</span><span>Order</span><span>Visit</span></span>
      </div>
      <div className="mt-4 flex items-center gap-3">
        <div className="flex-1">
          <p className="font-display text-lg font-bold leading-tight text-white">Fresh. Local. Daily.</p>
          <span className="mt-2 inline-block rounded-full bg-amber-400 px-3 py-1 text-[9px] font-bold text-slate-900">Order online</span>
        </div>
        <div className="h-20 w-20 rounded-full bg-gradient-to-br from-amber-300 to-orange-500" />
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {[0, 1, 2].map((i) => <div key={i} className="h-8 rounded bg-white/10" />)}
      </div>
    </div>
  );
}

function ShopSite() {
  return (
    <div className="h-full bg-white p-4 text-slate-900">
      <div className="flex items-center justify-between text-[9px]">
        <span className="font-bold">THREAD&CO</span>
        <span className="rounded bg-slate-900 px-1.5 py-0.5 text-white">Cart (2)</span>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {[
          "from-orange-200 to-orange-400",
          "from-sky-200 to-sky-400",
          "from-lime-200 to-emerald-400",
        ].map((g, i) => (
          <div key={i}>
            <div className={`h-20 rounded bg-gradient-to-br ${g}`} />
            <div className="mt-1.5 h-1.5 w-10 rounded bg-slate-300" />
            <div className="mt-1 h-1.5 w-6 rounded bg-slate-900" />
          </div>
        ))}
      </div>
    </div>
  );
}

function SaasDashboard() {
  return (
    <div className="flex h-full bg-night">
      <div className="w-12 space-y-2 border-r border-white/10 p-2">
        <div className="h-6 w-6 rounded-md bg-indigo-500" />
        {[0, 1, 2, 3].map((i) => <div key={i} className="h-1.5 rounded bg-white/15" />)}
      </div>
      <div className="flex-1 p-3">
        <div className="grid grid-cols-3 gap-2">
          {["MRR", "Users", "Churn"].map((k, i) => (
            <div key={k} className="rounded-md bg-white/5 p-2">
              <p className="text-[8px] text-slate-500">{k}</p>
              <p className="font-display text-xs font-bold text-white">{["₹4.2L", "1,920", "1.8%"][i]}</p>
            </div>
          ))}
        </div>
        <svg viewBox="0 0 200 70" className="mt-3 h-20 w-full">
          <defs>
            <linearGradient id="sg" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#818cf8" stopOpacity=".5" />
              <stop offset="1" stopColor="#818cf8" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M0 60 L25 48 L50 52 L75 34 L100 40 L125 22 L150 28 L175 10 L200 14 L200 70 L0 70Z" fill="url(#sg)" />
          <path d="M0 60 L25 48 L50 52 L75 34 L100 40 L125 22 L150 28 L175 10 L200 14" fill="none" stroke="#22d3ee" strokeWidth="2" />
        </svg>
      </div>
    </div>
  );
}

function BookingSaas() {
  return (
    <div className="h-full bg-gradient-to-br from-violet-950 to-ink p-4">
      <p className="text-[10px] font-semibold text-white">Today's bookings</p>
      <div className="mt-2 space-y-1.5">
        {[
          ["10:00", "Haircut — Rohan", "bg-emerald-400"],
          ["11:30", "Consult — Meera", "bg-indigo-400"],
          ["13:00", "Massage — Kabir", "bg-amber-400"],
          ["15:15", "Facial — Sana", "bg-rose-400"],
        ].map(([t, n, c]) => (
          <div key={t} className="flex items-center gap-2 rounded-md bg-white/5 px-2 py-1.5 text-[9px] text-slate-300">
            <span className={`h-5 w-1 rounded ${c}`} />
            <span className="w-8 text-slate-500">{t}</span>
            {n}
          </div>
        ))}
      </div>
    </div>
  );
}

function AutomationFlow() {
  const Node = ({ label, c }: { label: string; c: string }) => (
    <div className={`rounded-lg border px-2.5 py-2 text-[9px] font-semibold text-white ${c}`}>{label}</div>
  );
  return (
    <div className="flex h-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-ink to-slate-900 p-4">
      <div className="flex w-full items-center justify-between">
        <Node label="New lead" c="border-cyan-400/50 bg-cyan-400/10" />
        <svg className="h-2 flex-1" preserveAspectRatio="none" viewBox="0 0 100 2">
          <line x1="0" y1="1" x2="100" y2="1" stroke="#22d3ee" strokeWidth="1.5" strokeDasharray="4 4" className="animate-flow" />
        </svg>
        <Node label="CRM" c="border-indigo-400/50 bg-indigo-400/10" />
        <svg className="h-2 flex-1" preserveAspectRatio="none" viewBox="0 0 100 2">
          <line x1="0" y1="1" x2="100" y2="1" stroke="#22d3ee" strokeWidth="1.5" strokeDasharray="4 4" className="animate-flow" />
        </svg>
        <Node label="Email" c="border-emerald-400/50 bg-emerald-400/10" />
      </div>
      <div className="flex w-full items-center justify-end gap-2 pr-6">
        <svg className="h-2 w-16" preserveAspectRatio="none" viewBox="0 0 100 2">
          <line x1="0" y1="1" x2="100" y2="1" stroke="#22d3ee" strokeWidth="1.5" strokeDasharray="4 4" className="animate-flow" />
        </svg>
        <Node label="Slack alert" c="border-amber-400/50 bg-amber-400/10" />
      </div>
    </div>
  );
}

function InvoiceAutomation() {
  return (
    <div className="h-full bg-gradient-to-br from-emerald-950 to-ink p-4">
      <p className="text-[10px] font-semibold text-white">Auto-invoicing</p>
      <div className="mt-2 space-y-1.5">
        {[
          ["INV-1042", "Sent", "text-sky-300"],
          ["INV-1043", "Paid", "text-emerald-300"],
          ["INV-1044", "Reminder", "text-amber-300"],
          ["INV-1045", "Paid", "text-emerald-300"],
        ].map(([id, st, c]) => (
          <div key={id} className="flex items-center justify-between rounded-md bg-white/5 px-2.5 py-1.5 text-[9px] text-slate-300">
            {id}
            <span className={`font-semibold ${c}`}>{st}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const projects: {
  title: string;
  desc: string;
  category: Category;
  url: string;
  tags: string[];
  Mock: () => ReactNode;
}[] = [
  { title: "Creative Designer Portfolio", desc: "Bold visual gallery with case studies and a contact form.", category: "Portfolio Sites", url: "alex.design", tags: ["Gallery", "Case studies"], Mock: DesignerPortfolio },
  { title: "Developer Portfolio", desc: "Terminal-inspired personal site showcasing repos and skills.", category: "Portfolio Sites", url: "yourname.dev", tags: ["GitHub feed", "Resume"], Mock: DeveloperPortfolio },
  { title: "Agency / Studio Portfolio", desc: "Clean company portfolio with project showcase and inquiries.", category: "Portfolio Sites", url: "studionorth.com", tags: ["Team", "Projects"], Mock: AgencyPortfolio },
  { title: "Local Business Website", desc: "Fast, mobile-first site with menu, online ordering and maps.", category: "Websites", url: "purecafe.in", tags: ["SEO", "Ordering"], Mock: BusinessSite },
  { title: "E-commerce Storefront", desc: "Product catalogue, cart and secure checkout.", category: "Websites", url: "threadandco.com", tags: ["Cart", "Payments"], Mock: ShopSite },
  { title: "Analytics SaaS Dashboard", desc: "Multi-tenant dashboard with subscriptions and live metrics.", category: "SaaS", url: "app.metricly.io", tags: ["Auth", "Billing"], Mock: SaasDashboard },
  { title: "Booking Platform", desc: "Appointment scheduling with reminders for service businesses.", category: "SaaS", url: "book.salonly.app", tags: ["Calendar", "SMS"], Mock: BookingSaas },
  { title: "Lead-to-CRM Automation", desc: "Website leads auto-routed to CRM, email and team chat.", category: "Automation", url: "workflow.builder", tags: ["Zapier-style", "APIs"], Mock: AutomationFlow },
  { title: "Invoice & Reminder Bot", desc: "Invoices generated, sent and followed up automatically.", category: "Automation", url: "billing.automate", tags: ["Payments", "Email"], Mock: InvoiceAutomation },
];

export default function Portfolio() {
  const [active, setActive] = useState<(typeof filters)[number]>("All");
  const shown = projects.filter((p) => active === "All" || p.category === active);

  return (
    <section id="portfolio" className="relative border-y border-lilac-200 bg-gradient-to-b from-lilac-100 to-lilac-50 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <SectionHeading
            eyebrow="Portfolio"
            title={
              <>
                Portfolios &amp; projects we <span className="text-gradient">can build</span>
              </>
            }
            desc="A look at the kind of work we deliver. These are concept designs that show our style and range — your project will be designed from scratch around your brand."
          />
        </Reveal>

        <Reveal className="mt-10">
          <div className="flex flex-wrap justify-center gap-2" role="tablist">
            {filters.map((f) => (
              <button
                key={f}
                role="tab"
                aria-selected={active === f}
                onClick={() => setActive(f)}
                className={cn(
                  "rounded-full border px-5 py-2 text-sm font-medium transition",
                  active === f
                    ? "border-transparent bg-ink text-white shadow-lg shadow-lilac-500/30"
                    : "border-lilac-300 bg-white/60 text-ink/70 hover:border-lilac-500 hover:text-ink"
                )}
              >
                {f}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {shown.map((p) => (
            <motion.article
              key={p.title}
              layout
              initial={{ opacity: 0, y: 22, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              whileHover={{ y: -8, rotateX: 1.5, rotateY: -1.5, scale: 1.015 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              style={{ transformPerspective: 900 }}
              className="group rounded-2xl border border-lilac-200 bg-white p-4 shadow-lg shadow-lilac-500/5 hover:border-lilac-400 hover:shadow-2xl hover:shadow-lilac-500/20"
            >
              <Frame url={p.url}>
                <div className="h-full transition duration-500 group-hover:scale-[1.04]">
                  <p.Mock />
                </div>
              </Frame>
              <div className="px-1 pb-1 pt-5">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display text-lg font-semibold text-ink">{p.title}</h3>
                  <span className="shrink-0 rounded-full bg-lilac-100 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-lilac-700">
                    {p.category}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-ink/60">{p.desc}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <span key={t} className="rounded-md border border-lilac-200 px-2 py-0.5 text-[11px] text-ink/55">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <Reveal className="mt-14">
          <div className="flex flex-col items-center justify-between gap-5 rounded-2xl border border-lilac-500/30 bg-gradient-to-r from-ink via-lilac-800 to-lilac-700 p-8 text-center sm:flex-row sm:text-left">
            <div>
              <h3 className="font-display text-2xl font-bold text-white">Want a portfolio website of your own?</h3>
              <p className="mt-1.5 text-lilac-100/80">
                Freelancer, creator, consultant or company — we'll build one that wins you clients.
              </p>
            </div>
            <a
              href="#contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-ink transition hover:bg-lilac-200"
            >
              Order your portfolio <Icon.Arrow className="h-4 w-4" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
