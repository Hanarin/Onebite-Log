import { useFollowingsData } from "@/hooks/queries/use-followings-data";
import Fallback from "@/components/fallback";
import Loader from "@/components/loader";
import FollowItem from "@/components/follow/follow-item";
import { useSession } from "@/store/session";

export default function FollowingList({ userId }: { userId: string }) {
  const session = useSession();

  const {
    data: followings,
    error: fetchFollowingsError,
    isPending: isFetchFollowingsPending,
  } = useFollowingsData(userId);

  if (fetchFollowingsError || !session) return <Fallback />;
  if (isFetchFollowingsPending) return <Loader />;

  return (
    <div>
      {followings.map((following) => (
        <FollowItem userId={following.following.id} />
      ))}
    </div>
  );
}
