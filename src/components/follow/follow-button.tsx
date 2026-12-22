import { useSession } from "@/store/session";
import { Button } from "@/components/ui/button";
import { useCreateFollow } from "@/hooks/mutations/follow/use-create-follow";
import { toast } from "sonner";
import { useDeleteFollow } from "@/hooks/mutations/follow/use-delete-follow";

export default function FollowButton({
  userId,
  isFollower,
  isFollowee,
}: {
  userId: string;
  isFollower: boolean;
  isFollowee: boolean;
}) {
  const session = useSession();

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

  return (
    <div className="flex gap-5">
      {isFollowee ? (
        <Button
          disabled={isPending}
          onClick={() =>
            deleteFollow({
              follower_id: session!.user.id,
              followee_id: userId,
            })
          }
          variant={"secondary"}
          className="cursor-pointer"
        >
          언팔로우
        </Button>
      ) : (
        <Button
          disabled={isPending}
          onClick={() =>
            createFollow({
              follower_id: session!.user.id,
              followee_id: userId,
            })
          }
          className="cursor-pointer"
        >
          {isFollower ? "맞팔로우" : "팔로우"}
        </Button>
      )}
    </div>
  );
}
