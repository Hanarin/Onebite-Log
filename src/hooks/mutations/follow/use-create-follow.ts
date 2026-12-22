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
          if (!followers)
            throw new Error(
              "팔로워 목록이 캐시 데이터에 저장되어있지 않습니다.",
            );
          if (!profile)
            throw new Error("사용자의 프로필 정보를 찾을 수 없습니다.");
          return [{ ...newFollow, follower: profile }, ...followers];
        },
      );
    },
    onError: (error) => {
      if (callbacks?.onError) callbacks.onError(error);
    },
  });
}
