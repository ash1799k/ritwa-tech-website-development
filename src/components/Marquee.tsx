const stack = [
  "React", "TypeScript", "Node.js", "Python", "Next.js", "PostgreSQL", "MongoDB", "Tailwind CSS",
  "AWS", "Docker", "REST & GraphQL", "Stripe", "Zapier / n8n", "Firebase",
];

export default function Marquee() {
  const items = [...stack, ...stack];
  return (
    <section aria-label="Technologies we use" className="border-y border-lilac-200 bg-white/60 py-6">
      <div className="mask-fade-x pause-hover overflow-hidden">
        <div className="marquee-track animate-marquee flex w-max gap-4">
          {items.map((s, i) => (
            <span
              key={i}
              className="flex items-center gap-3 rounded-full border border-lilac-200 bg-lilac-50 px-5 py-2 font-mono text-sm font-medium text-lilac-700"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-lilac-500" />
              {s}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
