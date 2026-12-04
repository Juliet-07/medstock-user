import { useState } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const roles = [
  {
    id: "manager",
    label: "Pharmacy manager",
    summary: "Runs the pharmacy account and has the final say on what enters inventory.",
    abilities: [
      "Create and manage staff accounts",
      "Approve or reject medicine submissions",
      "Set minimum, reorder and maximum stock levels",
      "Watch alerts, analytics and forecasts",
      "Review every stock movement and who made it",
    ],
  },
  {
    id: "staff",
    label: "Pharmacy staff",
    summary: "Handles the daily work of recording what comes in and goes out.",
    abilities: [
      "Submit new medicines for approval",
      "Record stock in and out, with a reason",
      "Browse the approved inventory",
      "See live alerts for the pharmacy",
      "Follow the status of their own submissions",
    ],
  },
  {
    id: "admin",
    label: "MedStock team",
    summary: "Checks every pharmacy before it goes live and keeps the platform in good order.",
    abilities: [
      "Review pharmacy registration requests",
      "Approve or reject each request with a reason",
      "See all pharmacies and their users",
      "View a pharmacy's inventory for support",
    ],
  },
];

export default function Roles() {
  const [active, setActive] = useState(roles[0].id);
  const role = roles.find((r) => r.id === active) ?? roles[0];

  return (
    <section className="bg-background py-20 lg:py-28">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-[1fr_1.1fr] lg:gap-16 lg:px-12">
        <div>
          <h2 className="font-landing text-3xl font-extrabold tracking-tight sm:text-4xl">
            The right access for each person
          </h2>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-muted-foreground">
            People only see and change what their role allows, so mistakes stay small and every
            change has an owner.
          </p>

          <div role="tablist" aria-label="Roles" className="mt-8 flex flex-wrap gap-2">
            {roles.map((r) => (
              <button
                key={r.id}
                type="button"
                role="tab"
                id={`role-tab-${r.id}`}
                aria-selected={active === r.id}
                aria-controls="role-panel"
                onClick={() => setActive(r.id)}
                className={cn(
                  "rounded-full border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                  active === r.id
                    ? "border-primary bg-primary text-primary-foreground"
                    : "bg-card text-foreground hover:bg-accent",
                )}
              >
                {r.label}
              </button>
            ))}
          </div>
        </div>

        <div
          id="role-panel"
          role="tabpanel"
          aria-labelledby={`role-tab-${active}`}
          className="rounded-2xl border bg-card p-6 shadow-card sm:p-8"
        >
          <p className="font-landing text-xl font-bold">{role.label}</p>
          <p className="mt-2 text-muted-foreground">{role.summary}</p>
          <ul className="mt-6 space-y-3">
            {role.abilities.map((a) => (
              <li key={a} className="flex gap-3 text-sm">
                <Check className="mt-0.5 size-4 shrink-0 text-success" aria-hidden />
                <span>{a}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
