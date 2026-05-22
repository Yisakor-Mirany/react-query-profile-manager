import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchProfile, updateProfile } from "../api/profileApi";

const PROFILE_KEY = ["userProfile"];

/**
 * Encapsulates all server-state logic for the user profile.
 * Consumers receive both the query result and the mutation handler,
 * keeping components free of data-fetching concerns.
 */
export function useProfile() {
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: PROFILE_KEY,
    queryFn: fetchProfile,
  });

  const mutation = useMutation({
    mutationFn: updateProfile,
    onSuccess: (savedData) => {
      // Replace the cached value immediately with the server-confirmed data
      queryClient.setQueryData(PROFILE_KEY, savedData);
      // Also mark the query stale so background refetch stays in sync
      queryClient.invalidateQueries({ queryKey: PROFILE_KEY });
    },
  });

  return { query, mutation };
}
