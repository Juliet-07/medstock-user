import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import axios from "axios";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import AuthShell from "@/components/auth/AuthShell";
import TrialTimeline from "@/components/auth/TrialTimeline";
import { usePlans } from "@/components/landing/usePlans";
import { trialSummary } from "@/components/landing/plans";
import { parseApiError } from "@/lib/apiError";
import { cn } from "@/lib/utils";

const initialValues = {
  firstName: "",
  lastName: "",
  email: "",
  pharmacyName: "",
  pharmacyLocation: "",
  pharmacyContactEmail: "",
  pharmacyContactPhone: "",
};

export default function SignupRequest() {
  const apiURL = import.meta.env.VITE_REACT_APP_BASE_URL;
  const [params] = useSearchParams();
  const { plans } = usePlans();

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState(initialValues);
  const [chosen, setChosen] = useState<string | null>(params.get("plan"));

  // Everyone starts on the free trial. The plan chosen here only tells us what to offer when the trial ends.
  const paidPlans = plans.filter((p) => !p.isTrial);
  const chosenPlan = paidPlans.find((p) => p.slug === chosen) ?? null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (error) setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await axios.post(`${apiURL}/auth/manager/register`, {
        ...form,
        ...(chosenPlan ? { intendedPlanId: chosenPlan.id } : {}),
      });
      setSubmitted(true);
    } catch (err) {
      const { message } = parseApiError(
        err,
        "We could not send your request. Please try again.",
      );
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <AuthShell aside={<TrialTimeline />}>
        <div className="animate-fade-in" role="status">
          <div className="mb-6 flex size-14 items-center justify-center rounded-full bg-success/15">
            <CheckCircle2 className="size-7 text-success" aria-hidden />
          </div>
          <h2 className="font-landing text-3xl font-extrabold tracking-tight">
            Request received
          </h2>
          <p className="mt-3 text-muted-foreground">
            We sent a confirmation to{" "}
            <strong className="text-foreground">{form.email}</strong>. Our team
            will review your pharmacy details and email you a temporary
            password. Your free trial starts when your request is approved.
          </p>
          {chosenPlan && (
            <p className="mt-3 text-sm text-muted-foreground">
              You told us you expect to need the{" "}
              <strong className="text-foreground">{chosenPlan.name}</strong>{" "}
              plan. You start on the free trial and can change plans at any
              time.
            </p>
          )}
          <p className="mt-3 text-sm text-muted-foreground">
            Cannot find the email? Check your spam folder.
          </p>
          <Button variant="outline" asChild className="mt-8">
            <Link to="/">
              <ArrowLeft className="mr-2 size-4" aria-hidden />
              Back to home
            </Link>
          </Button>
        </div>
      </AuthShell>
    );
  }

  return (
    <AuthShell aside={<TrialTimeline />}>
      <h2 className="font-landing text-3xl font-extrabold tracking-tight">
        Start your free trial
      </h2>
      <p className="mb-8 mt-2 text-muted-foreground">{trialSummary(plans)}</p>

      <form onSubmit={handleSubmit} className="space-y-7">
        <div role="group" aria-labelledby="g-pharmacy" className="space-y-4">
          <h3 id="g-pharmacy" className="font-landing text-base font-bold">
            Your pharmacy
          </h3>
          <div className="space-y-2">
            <Label htmlFor="pharmacyName">Pharmacy name</Label>
            <Input
              id="pharmacyName"
              name="pharmacyName"
              placeholder="PharmaCare Plus"
              value={form.pharmacyName}
              onChange={handleChange}
              required
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="pharmacyContactEmail">Pharmacy email</Label>
              <Input
                id="pharmacyContactEmail"
                name="pharmacyContactEmail"
                type="email"
                placeholder="info@pharmacy.com"
                value={form.pharmacyContactEmail}
                onChange={handleChange}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="pharmacyContactPhone">Pharmacy phone</Label>
              <Input
                id="pharmacyContactPhone"
                name="pharmacyContactPhone"
                type="tel"
                placeholder="+250 788 000 000"
                value={form.pharmacyContactPhone}
                onChange={handleChange}
                required
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="pharmacyLocation">Location</Label>
            <Input
              id="pharmacyLocation"
              name="pharmacyLocation"
              placeholder="KG 7 Ave, Kigali"
              value={form.pharmacyLocation}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div
          role="group"
          aria-labelledby="g-manager"
          className="space-y-4 border-t pt-7"
        >
          <h3 id="g-manager" className="font-landing text-base font-bold">
            Manager account
          </h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="firstName">First name</Label>
              <Input
                id="firstName"
                name="firstName"
                autoComplete="given-name"
                placeholder="Jane"
                value={form.firstName}
                onChange={handleChange}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="lastName">Last name</Label>
              <Input
                id="lastName"
                name="lastName"
                autoComplete="family-name"
                placeholder="Smith"
                value={form.lastName}
                onChange={handleChange}
                required
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Your email</Label>
            <Input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="jane@pharmacy.com"
              value={form.email}
              onChange={handleChange}
              required
            />
            <p className="text-xs text-muted-foreground">
              We send your temporary password here after approval.
            </p>
          </div>
        </div>

        {paidPlans.length > 0 && (
          <div role="group" aria-labelledby="g-plan" className="border-t pt-7">
            <h3 id="g-plan" className="mb-1 font-landing text-base font-bold">
              Plan you expect to need
            </h3>
            <p className="mb-3 text-sm text-muted-foreground">
              Optional. You start on the free trial either way, and you can
              change plans at any time.
            </p>
            <div
              className="flex flex-wrap gap-2"
              role="radiogroup"
              aria-label="Plan you expect to need"
            >
              {[{ slug: "", name: "Not sure yet" }, ...paidPlans].map((p) => {
                const selected = (chosenPlan?.slug ?? "") === p.slug;
                return (
                  <button
                    key={p.slug || "none"}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => setChosen(p.slug || null)}
                    className={cn(
                      "rounded-full border px-4 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      selected
                        ? "border-primary bg-primary text-primary-foreground"
                        : "bg-card text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {p.name}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {error && (
          <p
            role="alert"
            className="rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive"
          >
            {error}
          </p>
        )}

        <Button
          type="submit"
          variant="warning"
          size="lg"
          className="w-full font-semibold"
          disabled={loading}
        >
          {loading ? "Sending…" : "Request free trial"}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        Already have access?{" "}
        <Link to="/login" className="font-medium text-primary hover:underline">
          Sign in
        </Link>
      </p>
    </AuthShell>
  );
}
