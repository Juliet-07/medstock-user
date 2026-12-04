import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { fallbackPlans, type PublicPlan } from "./plans";

/** Active plans from the API. Falls back to the built-in list if the API is unreachable. */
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

  const live = !!query.data?.length;
  return {
    plans: live ? query.data! : fallbackPlans,
    live,
    isLoading: query.isLoading,
  };
}
