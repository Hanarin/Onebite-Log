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
          if (!followers)
            throw new Error(
              "팔로워 목록이 캐시 데이터에 저장되어있지 않습니다.",
            );
          return followers.filter(
            (follower) => follower.follower_id !== session!.user.id,
          );
        },
      );
    },
    onError: (error) => {
      if (callbacks?.onError) callbacks.onError(error);
    },
  });
}
