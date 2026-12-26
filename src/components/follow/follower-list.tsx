import { useFollowersData } from "@/hooks/queries/use-followers-data";
import Fallback from "@/components/fallback";
import Loader from "@/components/loader";
import FollowItem from "@/components/follow/follow-item";
import { useSession } from "@/store/session";

export default function FollowerList({ userId }: { userId: string }) {
  const session = useSession();

  const {
    data: followers,
    error: fetchFollowersError,
    isPending: isFetchFollowersPending,
  } = useFollowersData(userId);

  if (fetchFollowersError || !session) return <Fallback />;
  if (isFetchFollowersPending) return <Loader />;

  return (
    <div>
      {followers.map((follower) => (
        <FollowItem userId={follower.follower.id} />
      ))}
    </div>
  );
}
