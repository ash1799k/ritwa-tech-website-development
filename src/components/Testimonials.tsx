import { Icon, Reveal, SectionHeading } from "./shared";

/**
 * ✏️ PLACEHOLDER REVIEWS — replace these with real feedback from your clients
 * (with their permission) before you launch publicly.
 */
const reviews = [
  { quote: "They turned a messy spreadsheet process into a clean dashboard in a few weeks. Our team saves hours every single day.", name: "Operations Manager", role: "Logistics company" },
  { quote: "My portfolio website finally looks as good as my work. I started getting enquiries within the first week of launch.", name: "Freelance Photographer", role: "Portfolio website" },
  { quote: "Communication was crystal clear. Ayush explained every step in plain language and delivered right on time.", name: "Clinic Owner", role: "Booking system" },
  { quote: "The lead automation is unreal — enquiries go straight to our CRM and the team gets pinged instantly. Nothing slips through now.", name: "Sales Head", role: "Services startup" },
  { quote: "Fast, clean and exactly what we imagined. Our new website loads instantly and customers keep complimenting it.", name: "Café Owner", role: "Business website" },
  { quote: "We went from idea to a working SaaS MVP much faster than we expected, and the code quality is excellent.", name: "Startup Founder", role: "SaaS MVP" },
];

function Card({ r }: { r: (typeof reviews)[number] }) {
  return (
    <figure className="w-[330px] shrink-0 rounded-2xl border border-lilac-200 bg-white p-6 shadow-lg shadow-lilac-500/10 sm:w-[390px]">
      <div className="flex gap-0.5 text-amber-400">
        {Array.from({ length: 5 }).map((_, i) => (
          <Icon.Star key={i} className="h-4 w-4" />
        ))}
      </div>
      <blockquote className="mt-4 text-[15px] leading-relaxed text-ink/80">“{r.quote}”</blockquote>
      <figcaption className="mt-5 flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-lilac-500 to-fuchsia-300 font-display font-bold text-white">
          {r.name[0]}
        </span>
        <span>
          <span className="block text-sm font-semibold text-ink">{r.name}</span>
          <span className="block text-xs text-ink/50">{r.role}</span>
        </span>
      </figcaption>
    </figure>
  );
}

export default function Testimonials() {
  const row1 = [...reviews, ...reviews];
  const row2 = [...reviews.slice().reverse(), ...reviews.slice().reverse()];
  return (
    <section id="testimonials" className="relative overflow-hidden py-24 sm:py-32">
      <div className="absolute left-1/2 top-1/2 h-96 w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-lilac-200/70 blur-[120px]" />
      <div className="relative">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal>
            <SectionHeading
              eyebrow="Kind words"
              title={<>Clients who <span className="text-gradient">love</span> working with us</>}
              desc="Real problems, solved properly. Here's what the people we build for have to say."
            />
          </Reveal>
        </div>

        <div className="mask-fade-x pause-hover mt-14 space-y-5 overflow-hidden">
          <div className="marquee-track animate-marquee flex w-max gap-5">
            {row1.map((r, i) => <Card key={i} r={r} />)}
          </div>
          <div className="marquee-track animate-marquee-rev flex w-max gap-5">
            {row2.map((r, i) => <Card key={i} r={r} />)}
          </div>
        </div>
      </div>
    </section>
  );
}
