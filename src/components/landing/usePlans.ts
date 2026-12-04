import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import type { PublicPlan } from "./plans";

/**
 * The active plans the super admin has created. The list is empty until they create some,
 * and when the API can not be reached, so every caller must handle an empty list.
 */
export function usePlans() {
  const query = useQuery({
    queryKey: ["public-plans"],
    queryFn: async () => {
      const { data } = await axios.get<PublicPlan[]>(
        `${import.meta.env.VITE_REACT_APP_BASE_URL}/plans`,
      );
      return data;
    },
    staleTime: 5 * 60 * 1000,
    retry: 1,
  });

  const plans = query.data ?? [];
  return {
    plans,
    live: plans.length > 0,
    isLoading: query.isLoading,
    isError: query.isError,
  };
}
