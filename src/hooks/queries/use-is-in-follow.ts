import { fetchIsInFollow } from "@/api/follow";
import { QUERY_KEYS } from "@/lib/constants";
import { useQuery } from "@tanstack/react-query";

export function useIsInFollow({
  followerId,
  followeeId,
}: {
  followerId: string;
  followeeId: string;
}) {
  return useQuery({
    queryKey: QUERY_KEYS.follow.isInFollow({ followerId, followeeId }),
    queryFn: () =>
      fetchIsInFollow({ follower_id: followerId, followee_id: followeeId }),
  });
}
