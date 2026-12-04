import { Navigate, Outlet, useLocation } from "react-router-dom";
import { Loader2, LockKeyhole, LogOut } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useSubscription } from "@/hooks/useSubscription";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/subscription";

/** Pages a manager can still open after the subscription has ended. */
const OPEN_WHEN_LOCKED = ["/manager/billing"];

function Centered({ children }: { children: React.ReactNode }) {
  return <div className="flex min-h-screen items-center justify-center bg-background p-6">{children}</div>;
}

/**
 * Sits inside ProtectedRoute. When the pharmacy's subscription has ended:
 * - the manager is sent to Billing, the one place that still works, so they can renew;
 * - staff see a locked screen telling them to ask their manager.
 */
export default function SubscriptionGate() {
  const { user, logout } = useAuth();
  const { pathname } = useLocation();
  const { data, isLoading } = useSubscription();

  if (isLoading) {
    return (
      <Centered>
        <Loader2 className="size-6 animate-spin text-muted-foreground" aria-label="Loading" />
      </Centered>
    );
  }

  if (!data?.locked) return <Outlet />;

  if (user?.role === "MANAGER") {
    return OPEN_WHEN_LOCKED.includes(pathname) ? <Outlet /> : <Navigate to="/manager/billing" replace />;
  }

  return (
    <Centered>
      <div className="max-w-md text-center" role="alert">
        <div className="mx-auto mb-6 flex size-14 items-center justify-center rounded-full bg-warning/15">
          <LockKeyhole className="size-7 text-warning" aria-hidden />
        </div>
        <h1 className="font-landing text-2xl font-extrabold tracking-tight">Your pharmacy's access has paused</h1>
        <p className="mt-3 text-muted-foreground">
          The subscription ended on {formatDate(data.currentPeriodEnd)}. Ask your manager to renew it. Nothing has been
          deleted, and you can sign in again as soon as it is renewed.
        </p>
        <Button variant="outline" className="mt-8" onClick={logout}>
          <LogOut className="mr-2 size-4" aria-hidden />
          Sign out
        </Button>
      </div>
    </Centered>
  );
}
