import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <div
        aria-hidden
        className="absolute inset-0 opacity-50 [background-image:radial-gradient(circle_at_1px_1px,hsl(204_45%_45%/0.5)_1px,transparent_0)] [background-size:22px_22px] [mask-image:linear-gradient(to_top,black,transparent_90%)]"
      />
      <div className="relative mx-auto max-w-6xl px-6 py-20 lg:px-12 lg:py-24">
        <h2 className="max-w-2xl font-landing text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
          Ready to see what's really on your shelves?
        </h2>
        <p className="mt-4 max-w-xl text-lg text-white/70">
          Start with 14 days free. Send your pharmacy details and our team will
          review your request and set you up.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button
            variant="warning"
            size="xl"
            asChild
            className="sm:min-w-[210px]"
          >
            <Link to="/signup">Start free trial</Link>
          </Button>
          <Button
            size="xl"
            variant="outline"
            asChild
            className="border-white/25 bg-transparent text-white hover:bg-white/10 hover:text-white"
          >
            <Link to="/login">Log in</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
