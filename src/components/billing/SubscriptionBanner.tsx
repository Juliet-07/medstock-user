import { Link } from "react-router-dom";
import { AlertTriangle, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import { useSubscription } from "@/hooks/useSubscription";
import { cn } from "@/lib/utils";
import { daysLeftText, formatDate } from "@/lib/subscription";

/**
 * A strip under the page header. It shows during the free trial, and for paid plans in the last
 * 7 days before they end. Managers get a button to Billing, staff get a plain notice.
 */
export default function SubscriptionBanner() {
  const { user } = useAuth();
  const { data } = useSubscription();
  if (!data || data.locked) return null;

  const ending = data.daysLeft <= 7;
  if (!data.isTrial && !ending) return null;

  const urgent = data.daysLeft <= 3;
  const isManager = user?.role === "MANAGER";
  const what = data.isTrial ? "free trial" : `${data.plan.name} plan`;

  return (
    <div
      role="status"
      className={cn(
        "flex flex-wrap items-center gap-x-4 gap-y-2 border-b px-4 py-2.5 text-sm lg:px-6",
        urgent ? "bg-destructive/10 text-destructive" : "bg-warning/15 text-foreground",
      )}
    >
      {urgent ? <AlertTriangle className="size-4 shrink-0" aria-hidden /> : <Clock className="size-4 shrink-0" aria-hidden />}
      <p className="min-w-0 flex-1">
        <span className="font-semibold">
          Your {what} {daysLeftText(data.daysLeft)}.
        </span>{" "}
        {isManager
          ? `Access ends on ${formatDate(data.currentPeriodEnd)}. Choose a plan to keep your team working.`
          : `Access ends on ${formatDate(data.currentPeriodEnd)}. Ask your manager to choose a plan.`}
      </p>
      {isManager && (
        <Button asChild size="sm" variant={urgent ? "destructive" : "warning"}>
          <Link to="/manager/billing">{data.isTrial ? "Choose a plan" : "Renew now"}</Link>
        </Button>
      )}
    </div>
  );
}
