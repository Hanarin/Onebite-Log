import { deleteFollow } from "@/api/follow";
import { QUERY_KEYS } from "@/lib/constants";
import { useSession } from "@/store/session";
import type { Follower, UseMutationCallback } from "@/types";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useDeleteFollow(callbacks?: UseMutationCallback) {
  const queryClient = useQueryClient();
  const session = useSession();

  return useMutation({
    mutationFn: deleteFollow,
    onSuccess: (deletedFollow) => {
      if (callbacks?.onSuccess) callbacks.onSuccess();

      queryClient.setQueryData<Follower[]>(
        QUERY_KEYS.follow.follower(deletedFollow.followee_id),
        (followers) => {
          if (!followers) return followers;
          return followers.filter(
            (follower) => follower.follower_id !== session!.user.id,
          );
        },
      );
      queryClient.setQueryData(
        QUERY_KEYS.follow.isInFollow({
          followerId: deletedFollow.follower_id,
          followeeId: deletedFollow.followee_id,
        }),
        false,
      );
    },
    onError: (error) => {
      if (callbacks?.onError) callbacks.onError(error);
    },
  });
}
