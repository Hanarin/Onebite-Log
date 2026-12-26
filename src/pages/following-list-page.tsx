import FollowingList from "@/components/follow/following-list";
import { useEffect } from "react";
import { Navigate, useParams } from "react-router";

export default function FollowingListPage() {
  const params = useParams();
  const userId = params.userId;

  useEffect(() => {
    window.scrollTo({
      top: 0,
    });
  }, []);

  if (!userId) return <Navigate to={"/"} replace />;

  return (
    <div>
      <FollowingList userId={userId} />
    </div>
  );
}
