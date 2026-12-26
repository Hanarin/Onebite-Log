import { useSession } from "@/store/session";
import { Button } from "@/components/ui/button";
import { useCreateFollow } from "@/hooks/mutations/follow/use-create-follow";
import { toast } from "sonner";
import { useDeleteFollow } from "@/hooks/mutations/follow/use-delete-follow";
import { useOpenAlertModal } from "@/store/alert-modal";
import { useProfileData } from "@/hooks/queries/use-profile-data";
import { useState } from "react";
import type { MouseEvent } from "react";

export default function FollowButton({
  userId,
  isFollowingMe,
  isFollowedByMe,
}: {
  userId: string;
  isFollowingMe: boolean;
  isFollowedByMe: boolean;
}) {
  const session = useSession();
  const { data: profile } = useProfileData(userId);
  const openAlertModal = useOpenAlertModal();

  const [isUnfollowButtonHovered, setIsUnfollowButtonHovered] = useState(false);

  const { mutate: createFollow, isPending: isCreateFollowPending } =
    useCreateFollow({
      onError: (error) => {
        toast.error("팔로우에 실패했습니다.", {
          position: "top-center",
        });
      },
    });

  const { mutate: deleteFollow, isPending: isDeleteFollowPending } =
    useDeleteFollow({
      onError: (error) => {
        toast.error("언팔로우에 실패했습니다.", {
          position: "top-center",
        });
      },
    });

  const isPending = isCreateFollowPending || isDeleteFollowPending;

  const handleFollowClick = (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();

    createFollow({
      follower_id: session!.user.id,
      followee_id: userId,
    });
  };

  const handleUnfollowClick = (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();

    openAlertModal({
      title: "언팔로우",
      description: `${profile?.nickname}님을 언팔로우 하시겠습니까?`,
      onPositive: () => {
        deleteFollow({
          follower_id: session!.user.id,
          followee_id: userId,
        });
      },
    });
  };

  return (
    <div className="flex gap-5">
      {isFollowedByMe ? (
        <Button
          disabled={isPending}
          onClick={handleUnfollowClick}
          variant={isUnfollowButtonHovered ? "destructive" : "secondary"}
          className="cursor-pointer"
          onMouseEnter={() => setIsUnfollowButtonHovered(true)}
          onMouseLeave={() => setIsUnfollowButtonHovered(false)}
        >
          {isUnfollowButtonHovered ? "언팔로우" : "팔로잉"}
        </Button>
      ) : (
        <Button
          disabled={isPending}
          onClick={handleFollowClick}
          className="cursor-pointer"
        >
          {isFollowingMe ? "맞팔로우" : "팔로우"}
        </Button>
      )}
    </div>
  );
}
