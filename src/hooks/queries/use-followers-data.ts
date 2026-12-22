import { fetchFollowers } from "@/api/follow";
import { QUERY_KEYS } from "@/lib/constants";
import { useQuery } from "@tanstack/react-query";

export function useFollowersData(userId: string) {
  return useQuery({
    queryKey: QUERY_KEYS.follow.follower(userId),
    queryFn: () => fetchFollowers(userId),
  });
}
