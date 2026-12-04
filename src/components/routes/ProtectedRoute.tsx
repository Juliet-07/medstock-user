import { Navigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import SubscriptionGate from "@/components/billing/SubscriptionGate";

export function getDashboardPath(role) {
  switch (role) {
    case "MANAGER":
      return "/manager/dashboard";
    case "STAFF":
      return "/staff/dashboard";
    default:
      return "/login";
  }
}

export default function ProtectedRoute({ allowedRole }) {
  const { isAuthenticated, user } = useAuth();

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />;
  }

  if (user.role !== allowedRole) {
    return <Navigate to={getDashboardPath(user.role)} replace />;
  }

  // Checks the subscription before showing any page.
  return <SubscriptionGate />;
}
