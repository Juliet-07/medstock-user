import { BellRing, Clock, Users } from "lucide-react";

const facts = [
  {
    icon: Clock,
    title: "Checked every hour",
    text: "Stock levels and expiry dates are reviewed automatically, day and night.",
  },
  {
    icon: BellRing,
    title: "Six kinds of alert",
    text: "From out of stock to expired, ranked by how urgent they are.",
  },
  {
    icon: Users,
    title: "A workspace for each role",
    text: "Managers, staff and the MedStock team each see what they need and nothing more.",
  },
];

export default function FactsStrip() {
  return (
    <section aria-label="Highlights" className="border-b bg-card">
      <div className="mx-auto grid max-w-6xl divide-y md:grid-cols-3 md:divide-x md:divide-y-0">
        {facts.map((f) => (
          <div key={f.title} className="flex gap-4 px-6 py-7 lg:px-10">
            <f.icon className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
            <div>
              <h2 className="font-landing text-base font-bold">{f.title}</h2>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{f.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
