import { useProfileData } from "@/hooks/queries/use-profile-data";
import Fallback from "@/components/fallback";
import Loader from "@/components/loader";
import defaultAvatar from "@/assets/default-avatar.png";
import { useSession } from "@/store/session";
import EditProfileButton from "@/components/profile/edit-profile-button";
import { useFollowersData } from "@/hooks/queries/use-followers-data";
import { useFollowingsData } from "@/hooks/queries/use-followings-data";
import FollowButton from "../follow/follow-button";
import { Link } from "react-router";

export default function ProfileInfo({ userId }: { userId: string }) {
  const session = useSession();

  const {
    data: profile,
    error: fetchProfileError,
    isPending: isFetchProfilePending,
  } = useProfileData(userId);

  const {
    data: followers,
    error: fetchFollowersError,
    isPending: isFetchFollowersPending,
  } = useFollowersData(userId);
  const {
    data: followings,
    error: fetchFollowingsError,
    isPending: isFetchFollowingsPending,
  } = useFollowingsData(userId);

  if (fetchProfileError || fetchFollowersError || fetchFollowingsError)
    return <Fallback />;
  if (
    isFetchProfilePending ||
    isFetchFollowersPending ||
    isFetchFollowingsPending
  )
    return <Loader />;

  const isMine = session?.user.id === userId;
  const isFollowingMe = followings.some(
    (following) => following.followee_id === session?.user.id,
  );
  const isFollowedByMe = followers.some(
    (follower) => follower.follower_id === session?.user.id,
  );

  return (
    <div className="flex flex-col items-center justify-center gap-5">
      <img
        src={profile.avatar_url || defaultAvatar}
        className="h-30 w-30 rounded-full object-cover"
      />
      <div className="flex flex-col gap-2">
        <div className="flex flex-col items-center gap-2">
          <div className="text-xl font-bold">{profile.nickname}</div>
          <div className="text-muted-foreground">{profile.bio}</div>
        </div>
        {isFollowingMe && (
          <div className="text-muted-foreground bg-accent rounded-sm px-1 text-sm">
            나를 팔로우합니다
          </div>
        )}
      </div>
      {isMine ? (
        <EditProfileButton />
      ) : (
        <FollowButton
          userId={userId}
          isFollowingMe={isFollowingMe}
          isFollowedByMe={isFollowedByMe}
        />
      )}
      <div className="flex gap-5">
        <Link
          className="flex cursor-pointer gap-2"
          to={`/following-list/${userId}`}
        >
          <div>{followings.length}</div>
          <div className="text-muted-foreground">팔로우 중</div>
        </Link>
        <Link
          className="flex cursor-pointer gap-2"
          to={`/follower-list/${userId}`}
        >
          <div>{followers.length}</div>
          <div className="text-muted-foreground">팔로워</div>
        </Link>
      </div>
    </div>
  );
}
