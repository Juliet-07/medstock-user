import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Pill, ShieldCheck, BarChart3, BrainCircuit, ArrowRight } from "lucide-react";
import { FaArchive } from "react-icons/fa";

const features = [
  {
    icon: Pill,
    title: "Inventory Management",
    description: "Track medicines, batches, and stock levels with real-time updates across your pharmacy.",
  },
  {
    icon: ShieldCheck,
    title: "Approval Workflow",
    description: "Staff submit, managers approve. Every medicine entry goes through a verified review process.",
  },
  {
    icon: BarChart3,
    title: "Smart Analytics",
    description: "Identify fast and slow-moving medicines to optimize purchasing and reduce waste.",
  },
  {
    icon: BrainCircuit,
    title: "AI Demand Forecast",
    description: "Predict short-term demand with AI-powered forecasting to prevent stockouts.",
  },
];

export default function Welcome() {
  return (
    <div className="min-h-screen bg-background">
      {/* Nav */}
      <nav className="flex items-center justify-between px-4 lg:px-10 py-4 bg-primary backdrop-blur-sm sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <FaArchive size={30} className="text-primary-foreground" />
          <span className="font-display font-bold text-xl text-primary-foreground">MedStock AI</span>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="ghost" asChild className="text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground">
            <Link to="/login">Login</Link>
          </Button>
          <Button asChild className="rounded-full bg-primary-foreground text-primary font-semibold hover:bg-primary-foreground/90">
            <Link to="/signup">Sign Up</Link>
          </Button>
        </div>
      </nav>

      {/* Hero */}
      <section className="gradient-hero text-primary-foreground">
        <div className="flex items-center justify-center py-20 px-4">
          <div className="max-w-2xl text-center">
            <h1 className="font-display text-4xl font-extrabold leading-tight mb-6">
              Pharmacy Inventory Management
            </h1>
            <p className="text-lg lg:text-xl text-primary-foreground/70 mb-10 max-w-lg mx-auto">
              Streamline your pharmacy operations with AI-powered stock management, demand forecasting, and real-time alerts.
            </p>
            <Button size="xl" asChild className="w-[320px] bg-primary-foreground text-primary hover:bg-primary-foreground/90">
              <Link to="/signup">
                Get Started
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-6 lg:px-12 py-20 lg:py-28">
        <div className="text-center mb-14">
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Everything your pharmacy needs
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            From medicine tracking to AI-powered demand predictions, streamline every part of your operation.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="bg-card rounded-xl border p-6 shadow-card hover:shadow-elevated transition-shadow duration-300"
            >
              <div className="w-11 h-11 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <f.icon className="w-5.5 h-5.5 text-primary" />
              </div>
              <h3 className="font-display font-semibold text-foreground mb-2">{f.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{f.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary/5 border-t">
        <div className="max-w-3xl mx-auto px-6 lg:px-12 py-16 text-center">
          <h2 className="font-display text-2xl lg:text-3xl font-bold text-foreground mb-4">
            Ready to modernize your pharmacy?
          </h2>
          <p className="text-muted-foreground mb-8">
            Submit your pharmacy details and our team will get you set up in no time.
          </p>
          <Button size="lg" asChild>
            <Link to="/signup">
              Get Started
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8 px-6 text-center text-sm text-muted-foreground">
        © 2026 MedStock AI. Built for pharmacies and clinics.
      </footer>
    </div>
  );
}
