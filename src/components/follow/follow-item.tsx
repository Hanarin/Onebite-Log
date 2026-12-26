import { useProfileData } from "@/hooks/queries/use-profile-data";
import defaultAvatar from "@/assets/default-avatar.png";
import Fallback from "@/components/fallback";
import Loader from "@/components/loader";
import { Link } from "react-router";
import FollowButton from "@/components/follow/follow-button";
import { useSession } from "@/store/session";
import { useIsInFollow } from "@/hooks/queries/use-is-in-follow";

export default function FollowItem({ userId }: { userId: string }) {
  const session = useSession();

  const {
    data: profile,
    error: fetchProfileError,
    isPending: isFetchProfilePending,
  } = useProfileData(userId);

  const {
    data: isFollowingMe,
    error: fetchIsFollowingMeError,
    isPending: isFetchIsFollowingMePending,
  } = useIsInFollow({
    followerId: userId,
    followeeId: session!.user.id,
  });

  const {
    data: isFollowedByMe,
    error: fetchIsFollowedByMeError,
    isPending: isFetchIsFollowedByMePending,
  } = useIsInFollow({
    followerId: session!.user.id,
    followeeId: userId,
  });

  const isMine = userId === session!.user.id;

  if (
    fetchProfileError ||
    fetchIsFollowingMeError ||
    fetchIsFollowedByMeError ||
    !session
  )
    return <Fallback />;
  if (
    isFetchProfilePending ||
    isFetchIsFollowingMePending ||
    isFetchIsFollowedByMePending
  )
    return <Loader />;

  return (
    <Link
      to={`/profile/${userId}`}
      className="hover:bg-accent/50 flex flex-1 justify-between p-4"
    >
      <div className="flex gap-3">
        <img
          src={profile.avatar_url || defaultAvatar}
          className="h-10 w-10 rounded-full object-cover"
        />
        <div className="flex flex-col gap-1">
          <div className="flex gap-3">
            <div className="font-bold hover:underline">{profile.nickname}</div>
            {isFollowingMe && (
              <div className="text-muted-foreground bg-accent rounded-sm px-1 text-sm">
                나를 팔로우합니다
              </div>
            )}
          </div>
          <div className="text-muted-foreground text-sm">{profile.bio}</div>
        </div>
      </div>
      {!isMine && (
        <FollowButton
          userId={userId}
          isFollowingMe={isFollowingMe}
          isFollowedByMe={isFollowedByMe}
        />
      )}
    </Link>
  );
}
