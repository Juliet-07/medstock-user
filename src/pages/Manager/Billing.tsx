import { useState } from "react";
import { Link } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  AlertTriangle,
  Check,
  Clock,
  FileText,
  Loader2,
  Receipt,
} from "lucide-react";
import ManagerDashboardLayout from "@/components/layout/ManagerDashboardLayout";
import axiosInstance from "@/lib/axiosInstance";
import { SUBSCRIPTION_KEY } from "@/hooks/useSubscription";
import { parseApiError } from "@/lib/apiError";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import {
  daysLeftText,
  formatDate,
  formatMoney,
  limitText,
  planPrice,
  type BillingCycle,
  type Currency,
  type Invoice,
  type Plan,
  type SubscriptionSummary,
} from "@/lib/subscription";

interface BillingResponse {
  subscription: SubscriptionSummary;
  plans: Plan[];
  invoices: Invoice[];
}

const BILLING_KEY = ["billing"];

const invoiceStatus: Record<
  Invoice["status"],
  { label: string; className: string }
> = {
  PENDING: {
    label: "Waiting for payment",
    className: "bg-warning/15 text-[hsl(38_90%_26%)]",
  },
  PAID: { label: "Paid", className: "bg-success/15 text-[hsl(152_60%_24%)]" },
  REJECTED: {
    label: "Payment not accepted",
    className: "bg-destructive/10 text-destructive",
  },
  CANCELLED: {
    label: "Cancelled",
    className: "bg-muted text-muted-foreground",
  },
};

function Pill({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        "rounded-full px-2.5 py-0.5 text-xs font-medium",
        className,
      )}
    >
      {children}
    </span>
  );
}

function Usage({
  label,
  used,
  limit,
}: {
  label: string;
  used: number;
  limit: number | null;
}) {
  const pct =
    limit === null
      ? 0
      : Math.min(100, Math.round((used / Math.max(limit, 1)) * 100));
  const full = limit !== null && used >= limit;
  return (
    <div>
      <div className="flex items-baseline justify-between text-sm">
        <span className="font-medium">{label}</span>
        <span
          className={cn(
            "tabular-nums",
            full ? "font-semibold text-destructive" : "text-muted-foreground",
          )}
        >
          {used} of {limit === null ? "unlimited" : limit}
        </span>
      </div>
      <Progress
        value={limit === null ? 0 : pct}
        className={cn("mt-2 h-2", full && "[&>div]:bg-destructive")}
      />
    </div>
  );
}

export default function Billing() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [cycle, setCycle] = useState<BillingCycle>("MONTHLY");
  const [currency, setCurrency] = useState<Currency>("usd");
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [confirmPlan, setConfirmPlan] = useState<Plan | null>(null);

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: BILLING_KEY,
    queryFn: async () =>
      (await axiosInstance.get<BillingResponse>("/manager/billing")).data,
  });

  const refresh = () => {
    queryClient.invalidateQueries({ queryKey: BILLING_KEY });
    queryClient.invalidateQueries({ queryKey: SUBSCRIPTION_KEY });
    queryClient.invalidateQueries({ queryKey: ["notifications"] });
  };
  const fail = (title: string) => (err: unknown) =>
    toast({
      variant: "destructive",
      title,
      description: parseApiError(err).message,
    });

  const requestUpgrade = useMutation({
    mutationFn: (plan: Plan) =>
      axiosInstance.post("/manager/billing/upgrade-request", {
        planId: plan.id,
        billingCycle: cycle,
        currency: currency.toUpperCase(),
      }),
    onSuccess: () => {
      setConfirmPlan(null);
      refresh();
      toast({
        title: "Invoice sent",
        description:
          "We emailed it to you. Pay it, then enter your payment reference below.",
      });
    },
    onError: fail("Could not create the invoice"),
  });

  if (isLoading) {
    return (
      <ManagerDashboardLayout>
        <div className="flex justify-center py-24">
          <Loader2
            className="size-6 animate-spin text-muted-foreground"
            aria-label="Loading"
          />
        </div>
      </ManagerDashboardLayout>
    );
  }

  if (isError || !data) {
    return (
      <ManagerDashboardLayout>
        <div className="mx-auto max-w-md py-24 text-center">
          <p className="font-semibold">
            We could not load your billing details.
          </p>
          <Button className="mt-4" variant="outline" onClick={() => refetch()}>
            Try again
          </Button>
        </div>
      </ManagerDashboardLayout>
    );
  }

  const { subscription: sub, plans, invoices } = data;
  const openInvoice = invoices.find((i) => i.status === "PENDING") ?? null;
  const lastRejected = !openInvoice
    ? invoices.find((i) => i.status === "REJECTED")
    : null;
  const paidPlans = plans.filter((p) => !p.isTrial);
  const yearlyAvailable = paidPlans.some(
    (p) => !p.isCustom && p.pricing[currency].yearly > 0,
  );

  return (
    <ManagerDashboardLayout>
      <div className="mx-auto max-w-6xl space-y-8">
        <div>
          <h1 className="font-display text-2xl font-bold">Plan and billing</h1>
          <p className="mt-1 text-muted-foreground">
            See your plan, choose a different one and track your invoices.
          </p>
        </div>

        {sub.locked && (
          <div
            role="alert"
            className="flex gap-3 rounded-xl border border-destructive/30 bg-destructive/10 p-4"
          >
            <AlertTriangle
              className="mt-0.5 size-5 shrink-0 text-destructive"
              aria-hidden
            />
            <div className="text-sm">
              <p className="font-semibold text-destructive">
                Your access has paused
              </p>
              <p className="mt-1">
                Your {sub.isTrial ? "free trial" : "plan"} ended on{" "}
                {formatDate(sub.currentPeriodEnd)}. Your staff accounts are
                switched off and the rest of the app is closed until you renew.
                Your data is safe. Choose a plan below, pay the invoice and we
                turn everything back on once we confirm your payment.
              </p>
            </div>
          </div>
        )}

        {/* Current plan */}
        <section className="grid gap-6 rounded-2xl border bg-card p-6 shadow-card lg:grid-cols-[1fr_1.1fr]">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="font-display text-xl font-bold">
                {sub.plan.name}
              </h2>
              <Pill
                className={
                  sub.locked
                    ? "bg-destructive/10 text-destructive"
                    : sub.isTrial
                      ? "bg-warning/15 text-[hsl(38_90%_26%)]"
                      : "bg-success/15 text-[hsl(152_60%_24%)]"
                }
              >
                {sub.locked ? "Ended" : sub.isTrial ? "Free trial" : "Active"}
              </Pill>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">
              {sub.plan.tagline}
            </p>

            <dl className="mt-6 space-y-3 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground">
                  {sub.locked ? "Ended on" : "Current period ends"}
                </dt>
                <dd className="font-medium">
                  {formatDate(sub.currentPeriodEnd)}
                </dd>
              </div>
              {!sub.locked && (
                <div className="flex justify-between gap-4">
                  <dt className="text-muted-foreground">Time left</dt>
                  <dd
                    className={cn(
                      "font-medium",
                      sub.daysLeft <= 3 && "text-destructive",
                    )}
                  >
                    {daysLeftText(sub.daysLeft)}
                  </dd>
                </div>
              )}
              {sub.billingCycle && (
                <div className="flex justify-between gap-4">
                  <dt className="text-muted-foreground">Billing</dt>
                  <dd className="font-medium">
                    {sub.billingCycle === "YEARLY" ? "Yearly" : "Monthly"}
                  </dd>
                </div>
              )}
              {sub.intendedPlan && sub.isTrial && (
                <div className="flex justify-between gap-4">
                  <dt className="text-muted-foreground">
                    Plan you chose at sign-up
                  </dt>
                  <dd className="font-medium">{sub.intendedPlan.name}</dd>
                </div>
              )}
            </dl>

            {sub.isTrial && !sub.locked && (
              <p className="mt-6 flex gap-2 rounded-lg bg-secondary p-3 text-sm text-muted-foreground">
                <Clock className="mt-0.5 size-4 shrink-0" aria-hidden />
                We remind you by email and in the app 7, 3 and 1 day before the
                trial ends. If no plan is chosen, your account and your staff
                accounts are switched off.
              </p>
            )}
          </div>

          <div className="space-y-5">
            <h3 className="font-semibold">What you use</h3>
            <Usage
              label="Staff accounts"
              used={sub.usage.staff}
              limit={sub.limits.maxStaff}
            />
            <Usage
              label="Branches"
              used={sub.usage.branches}
              limit={sub.limits.maxBranches}
            />
            <Usage
              label="Medicines"
              used={sub.usage.medicines}
              limit={sub.limits.maxMedicines}
            />
          </div>
        </section>

        {/* Open invoice */}
        {openInvoice && (
          <OpenInvoice invoice={openInvoice} onChanged={refresh} />
        )}

        {lastRejected && (
          <div
            role="status"
            className="flex gap-3 rounded-xl border border-destructive/30 bg-destructive/10 p-4 text-sm"
          >
            <AlertTriangle
              className="mt-0.5 size-5 shrink-0 text-destructive"
              aria-hidden
            />
            <div>
              <p className="font-semibold text-destructive">
                We could not accept the payment for {lastRejected.number}
              </p>
              <p className="mt-1">
                {lastRejected.rejectionReason ||
                  "We could not match the payment."}{" "}
                Choose a plan below to get a new invoice.
              </p>
            </div>
          </div>
        )}

        {/* Plans */}
        <section aria-labelledby="plans-heading">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 id="plans-heading" className="font-display text-xl font-bold">
                {sub.isTrial || sub.locked
                  ? "Choose a plan"
                  : "Change your plan"}
              </h2>
              <p className="mt-1 max-w-xl text-sm text-muted-foreground">
                Every plan includes AI-enhanced forecasting. We email you an
                invoice. Your plan changes when we confirm your payment.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              {yearlyAvailable && (
                <Segmented<BillingCycle>
                  label="Billing period"
                  value={cycle}
                  onChange={setCycle}
                  options={[
                    { value: "MONTHLY", label: "Monthly" },
                    { value: "YEARLY", label: "Yearly" },
                  ]}
                />
              )}
              <Segmented<Currency>
                label="Currency"
                value={currency}
                onChange={setCurrency}
                options={[
                  { value: "usd", label: "USD" },
                  { value: "rwf", label: "RWF" },
                ]}
              />
            </div>
          </div>

          {paidPlans.length === 0 && (
            <p className="mt-6 rounded-xl border border-dashed bg-card p-6 text-sm text-muted-foreground">
              No plans are available to choose yet. Our team is finalising them.
              Write to us and we will help you set one up.
            </p>
          )}

          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {paidPlans.map((plan) => {
              const current = plan.id === sub.plan.id && !sub.locked;
              const price = planPrice(plan, currency, cycle);
              const tooSmall = {
                staff:
                  plan.limits.maxStaff !== null &&
                  sub.usage.staff > plan.limits.maxStaff,
                branches:
                  plan.limits.maxBranches !== null &&
                  sub.usage.branches > plan.limits.maxBranches,
              };
              return (
                <div
                  key={plan.id}
                  className={cn(
                    "flex flex-col rounded-2xl border p-5",
                    plan.highlighted
                      ? "border-primary/50 bg-card shadow-elevated"
                      : "bg-card shadow-card",
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-lg font-bold">
                      {plan.name}
                    </h3>
                    {current ? (
                      <Pill className="bg-primary/10 text-primary">
                        Current plan
                      </Pill>
                    ) : sub.intendedPlan?.id === plan.id && sub.isTrial ? (
                      <Pill className="bg-accent text-accent-foreground">
                        You chose this
                      </Pill>
                    ) : null}
                  </div>
                  <p className="mt-1 min-h-10 text-sm text-muted-foreground">
                    {plan.tagline}
                  </p>

                  <p className="mt-4 font-display text-3xl font-extrabold tabular-nums">
                    {plan.isCustom ? (
                      "Let's talk"
                    ) : (
                      <>
                        {formatMoney(price, currency)}
                        <span className="ml-1 text-sm font-medium text-muted-foreground">
                          / {cycle === "MONTHLY" ? "month" : "year"}
                        </span>
                      </>
                    )}
                  </p>

                  <ul className="mt-4 flex-1 space-y-2 text-sm">
                    <li className="flex gap-2">
                      <Check
                        className="mt-0.5 size-4 shrink-0 text-success"
                        aria-hidden
                      />
                      {limitText(
                        plan.limits.maxStaff,
                        "staff account",
                        "staff accounts",
                      )}
                    </li>
                    <li className="flex gap-2">
                      <Check
                        className="mt-0.5 size-4 shrink-0 text-success"
                        aria-hidden
                      />
                      {limitText(plan.limits.maxBranches, "branch", "branches")}
                    </li>
                    {plan.features
                      .filter((f) => !/staff|branch/i.test(f))
                      .map((f) => (
                        <li key={f} className="flex gap-2">
                          <Check
                            className="mt-0.5 size-4 shrink-0 text-success"
                            aria-hidden
                          />
                          <span
                            className={
                              f.startsWith("AI-enhanced")
                                ? "font-semibold"
                                : undefined
                            }
                          >
                            {f}
                          </span>
                        </li>
                      ))}
                  </ul>

                  {(tooSmall.staff || tooSmall.branches) && !plan.isCustom && (
                    <p className="mt-4 rounded-md bg-warning/15 p-2.5 text-xs">
                      You have{" "}
                      {tooSmall.staff && `${sub.usage.staff} staff accounts`}
                      {tooSmall.staff && tooSmall.branches && " and "}
                      {tooSmall.branches && `${sub.usage.branches} branches`},
                      more than this plan allows. Your existing ones keep
                      working, but you cannot add more until you are within the
                      limit.
                    </p>
                  )}

                  {plan.isCustom ? (
                    <Button
                      className="mt-5"
                      variant="outline"
                      onClick={() => setQuoteOpen(true)}
                    >
                      {sub.networkQuote
                        ? "Update your quote request"
                        : "Ask for a quote"}
                    </Button>
                  ) : (
                    <Button
                      className="mt-5"
                      variant={plan.highlighted ? "warning" : "outline"}
                      disabled={price <= 0}
                      onClick={() => setConfirmPlan(plan)}
                    >
                      {current
                        ? "Renew this plan"
                        : sub.isTrial || sub.locked
                          ? `Choose ${plan.name}`
                          : `Switch to ${plan.name}`}
                    </Button>
                  )}
                  {plan.isCustom && sub.networkQuote && (
                    <p className="mt-2 text-xs text-muted-foreground">
                      You asked for a quote on{" "}
                      {formatDate(sub.networkQuote.requestedAt)}. We will be in
                      touch.
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Invoices */}
        <section aria-labelledby="invoices-heading">
          <h2 id="invoices-heading" className="font-display text-xl font-bold">
            Invoices
          </h2>
          {invoices.length === 0 ? (
            <div className="mt-4 rounded-2xl border border-dashed p-10 text-center text-sm text-muted-foreground">
              <Receipt className="mx-auto mb-3 size-6" aria-hidden />
              No invoices yet. When you choose a plan, its invoice appears here.
            </div>
          ) : (
            <div className="mt-4 overflow-x-auto rounded-2xl border bg-card shadow-card">
              <table className="w-full min-w-[40rem] text-sm">
                <thead>
                  <tr className="border-b text-left text-muted-foreground">
                    <th className="px-4 py-3 font-medium">Invoice</th>
                    <th className="px-4 py-3 font-medium">Plan</th>
                    <th className="px-4 py-3 font-medium">Issued</th>
                    <th className="px-4 py-3 text-right font-medium">Amount</th>
                    <th className="px-4 py-3 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {invoices.map((i) => (
                    <tr key={i.id}>
                      <td className="px-4 py-3 font-medium tabular-nums">
                        {i.number}
                      </td>
                      <td className="px-4 py-3">
                        {i.planName}{" "}
                        <span className="text-muted-foreground">
                          · {i.billingCycle === "YEARLY" ? "yearly" : "monthly"}
                        </span>
                      </td>
                      <td className="px-4 py-3">{formatDate(i.issuedAt)}</td>
                      <td className="px-4 py-3 text-right tabular-nums">
                        {formatMoney(i.amount, i.currency)}
                      </td>
                      <td className="px-4 py-3">
                        <Pill className={invoiceStatus[i.status].className}>
                          {invoiceStatus[i.status].label}
                        </Pill>
                        {i.status === "PENDING" && i.paymentReference && (
                          <span className="ml-2 text-xs text-muted-foreground">
                            Reference sent
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <p className="text-sm text-muted-foreground">
          Questions about billing? Reply to any invoice email and our team will
          help.{" "}
          <Link to="/manager/staff" className="text-primary hover:underline">
            Manage staff
          </Link>
        </p>
      </div>

      <Dialog
        open={!!confirmPlan}
        onOpenChange={(o) => !o && setConfirmPlan(null)}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Get an invoice for {confirmPlan?.name}?</DialogTitle>
            <DialogDescription>
              {confirmPlan && (
                <>
                  {formatMoney(
                    planPrice(confirmPlan, currency, cycle),
                    currency,
                  )}{" "}
                  billed {cycle === "MONTHLY" ? "monthly" : "yearly"}. We email
                  you the invoice with payment details. Your plan changes after
                  our team confirms your payment.
                  {openInvoice &&
                    ` This replaces your open invoice ${openInvoice.number}.`}
                </>
              )}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setConfirmPlan(null)}>
              Not now
            </Button>
            <Button
              variant="warning"
              disabled={requestUpgrade.isPending}
              onClick={() => confirmPlan && requestUpgrade.mutate(confirmPlan)}
            >
              {requestUpgrade.isPending ? "Sending…" : "Send me the invoice"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <QuoteDialog
        open={quoteOpen}
        onOpenChange={setQuoteOpen}
        onSent={refresh}
      />
    </ManagerDashboardLayout>
  );
}

function Segmented<T extends string>({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: T;
  onChange: (v: T) => void;
  options: { value: T; label: string }[];
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className="inline-flex rounded-full border bg-card p-1"
    >
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          aria-pressed={value === o.value}
          onClick={() => onChange(o.value)}
          className={cn(
            "rounded-full px-4 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            value === o.value
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:text-foreground",
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

function OpenInvoice({
  invoice,
  onChanged,
}: {
  invoice: Invoice;
  onChanged: () => void;
}) {
  const { toast } = useToast();
  const [reference, setReference] = useState("");
  const [note, setNote] = useState("");
  const submitted = !!invoice.paymentReference;

  const send = useMutation({
    mutationFn: () =>
      axiosInstance.post(
        `/manager/billing/invoices/${invoice.id}/payment-reference`,
        {
          reference: reference.trim(),
          ...(note.trim() ? { note: note.trim() } : {}),
        },
      ),
    onSuccess: () => {
      onChanged();
      toast({
        title: "Payment reference sent",
        description: "Our team will check it and confirm your plan.",
      });
    },
    onError: (err) =>
      toast({
        variant: "destructive",
        title: "Could not send the reference",
        description: parseApiError(err).message,
      }),
  });
  const cancel = useMutation({
    mutationFn: () =>
      axiosInstance.post(`/manager/billing/invoices/${invoice.id}/cancel`),
    onSuccess: () => {
      onChanged();
      toast({ title: "Invoice cancelled" });
    },
    onError: (err) =>
      toast({
        variant: "destructive",
        title: "Could not cancel",
        description: parseApiError(err).message,
      }),
  });

  return (
    <section
      aria-labelledby="open-invoice"
      className="rounded-2xl border-2 border-warning/60 bg-card p-6 shadow-card"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex gap-3">
          <FileText className="mt-1 size-5 shrink-0 text-warning" aria-hidden />
          <div>
            <h2 id="open-invoice" className="font-display text-lg font-bold">
              Invoice {invoice.number} is waiting for payment
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {invoice.planName},{" "}
              {invoice.billingCycle === "YEARLY" ? "yearly" : "monthly"} ·{" "}
              <span className="font-semibold text-foreground">
                {formatMoney(invoice.amount, invoice.currency)}
              </span>{" "}
              · issued {formatDate(invoice.issuedAt)}
            </p>
          </div>
        </div>
        <Button
          variant="ghost"
          size="sm"
          disabled={cancel.isPending}
          onClick={() => cancel.mutate()}
        >
          Cancel invoice
        </Button>
      </div>

      <ol className="mt-5 grid gap-3 text-sm sm:grid-cols-3">
        {[
          {
            n: 1,
            title: "Pay the invoice",
            text: "Use the payment details in the invoice email we sent you.",
            done: false,
          },
          {
            n: 2,
            title: "Send us the reference",
            text: "Enter your payment or transaction reference below.",
            done: submitted,
          },
          {
            n: 3,
            title: "We confirm",
            text: "Your plan changes as soon as our team confirms the payment.",
            done: false,
          },
        ].map((s) => (
          <li key={s.n} className="flex gap-3 rounded-lg bg-secondary/60 p-3">
            <span
              className={cn(
                "flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-bold",
                s.done
                  ? "bg-success text-success-foreground"
                  : "bg-primary/10 text-primary",
              )}
            >
              {s.done ? <Check className="size-3.5" aria-hidden /> : s.n}
            </span>
            <span>
              <span className="block font-semibold">{s.title}</span>
              <span className="text-muted-foreground">{s.text}</span>
            </span>
          </li>
        ))}
      </ol>

      {submitted ? (
        <p className="mt-5 rounded-lg bg-success/10 p-3 text-sm" role="status">
          You sent reference <strong>{invoice.paymentReference}</strong> on{" "}
          {formatDate(invoice.paymentReferenceAt)}. We are checking it. You will
          get an email and a notification when your plan changes.
        </p>
      ) : (
        <form
          className="mt-5 grid gap-4 sm:grid-cols-[1fr_1fr_auto] sm:items-end"
          onSubmit={(e) => {
            e.preventDefault();
            send.mutate();
          }}
        >
          <div className="space-y-2">
            <Label htmlFor="reference">Payment reference</Label>
            <Input
              id="reference"
              value={reference}
              onChange={(e) => setReference(e.target.value)}
              placeholder="Transaction ID or bank reference"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="note">Note (optional)</Label>
            <Input
              id="note"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Paid by MoMo from 0788…"
            />
          </div>
          <Button
            type="submit"
            variant="warning"
            disabled={send.isPending || !reference.trim()}
          >
            {send.isPending ? "Sending…" : "I have paid"}
          </Button>
        </form>
      )}
    </section>
  );
}

function QuoteDialog({
  open,
  onOpenChange,
  onSent,
}: {
  open: boolean;
  onOpenChange: (o: boolean) => void;
  onSent: () => void;
}) {
  const { toast } = useToast();
  const [staff, setStaff] = useState("");
  const [branches, setBranches] = useState("");
  const [message, setMessage] = useState("");

  const send = useMutation({
    mutationFn: () =>
      axiosInstance.post("/manager/billing/network-quote", {
        ...(staff ? { staff: Number(staff) } : {}),
        ...(branches ? { branches: Number(branches) } : {}),
        ...(message.trim() ? { message: message.trim() } : {}),
      }),
    onSuccess: () => {
      onSent();
      onOpenChange(false);
      toast({
        title: "Quote request sent",
        description: "Our team will contact you with a price for your group.",
      });
    },
    onError: (err) =>
      toast({
        variant: "destructive",
        title: "Could not send the request",
        description: parseApiError(err).message,
      }),
  });

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Ask for a Network quote</DialogTitle>
          <DialogDescription>
            The Network plan is priced for your group. Tell us what you need and
            we will reply with a price.
          </DialogDescription>
        </DialogHeader>
        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            send.mutate();
          }}
        >
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="q-staff">Staff accounts</Label>
              <Input
                id="q-staff"
                type="number"
                min={1}
                value={staff}
                onChange={(e) => setStaff(e.target.value)}
                placeholder="e.g. 40"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="q-branches">Branches</Label>
              <Input
                id="q-branches"
                type="number"
                min={1}
                value={branches}
                onChange={(e) => setBranches(e.target.value)}
                placeholder="e.g. 8"
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="q-message">Anything else we should know?</Label>
            <Textarea
              id="q-message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={3}
            />
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="submit" variant="warning" disabled={send.isPending}>
              {send.isPending ? "Sending…" : "Send request"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
