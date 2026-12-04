import { useEffect } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/lib/axiosInstance";
import { useAuth } from "@/context/AuthContext";
import { SUBSCRIPTION_LOCKED_EVENT, type SubscriptionSummary } from "@/lib/subscription";

export const SUBSCRIPTION_KEY = ["subscription"];

/** The signed-in pharmacy's subscription, kept fresh. */
export function useSubscription() {
  const { isAuthenticated } = useAuth();
  const queryClient = useQueryClient();

  // Any API call that comes back "subscription ended" refreshes this straight away.
  useEffect(() => {
    const refresh = () => queryClient.invalidateQueries({ queryKey: SUBSCRIPTION_KEY });
    window.addEventListener(SUBSCRIPTION_LOCKED_EVENT, refresh);
    return () => window.removeEventListener(SUBSCRIPTION_LOCKED_EVENT, refresh);
  }, [queryClient]);

  return useQuery({
    queryKey: SUBSCRIPTION_KEY,
    enabled: isAuthenticated,
    queryFn: async () => (await axiosInstance.get<SubscriptionSummary | null>("/subscription/me")).data,
    staleTime: 60 * 1000,
    refetchInterval: 5 * 60 * 1000,
    refetchOnWindowFocus: true,
    retry: 1,
  });
}
