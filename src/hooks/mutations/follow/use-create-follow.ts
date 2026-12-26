import { createFollow } from "@/api/follow";
import { useProfileData } from "@/hooks/queries/use-profile-data";
import { QUERY_KEYS } from "@/lib/constants";
import { useSession } from "@/store/session";
import type { Follower, UseMutationCallback } from "@/types";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useCreateFollow(callbacks?: UseMutationCallback) {
  const queryClient = useQueryClient();
  const session = useSession();
  const { data: profile } = useProfileData(session?.user.id);

  return useMutation({
    mutationFn: createFollow,
    onSuccess: (newFollow) => {
      if (callbacks?.onSuccess) callbacks.onSuccess();

      queryClient.setQueryData<Follower[]>(
        QUERY_KEYS.follow.follower(newFollow.followee_id),
        (followers) => {
          if (!followers || !profile) return followers;
          return [{ ...newFollow, follower: profile }, ...followers];
        },
      );

      queryClient.setQueryData(
        QUERY_KEYS.follow.isInFollow({
          followerId: newFollow.follower_id,
          followeeId: newFollow.followee_id,
        }),
        true,
      );
    },
    onError: (error) => {
      if (callbacks?.onError) callbacks.onError(error);
    },
  });
}
