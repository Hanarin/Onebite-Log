import { fetchFollowings } from "@/api/follow";
import { QUERY_KEYS } from "@/lib/constants";
import { useQuery } from "@tanstack/react-query";

export function useFollowingsData(userId: string) {
  return useQuery({
    queryKey: QUERY_KEYS.follow.following(userId),
    queryFn: () => fetchFollowings(userId),
  });
}
