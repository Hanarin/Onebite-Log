import FollowerList from "@/components/follow/follower-list";
import { useEffect } from "react";
import { Navigate, useParams } from "react-router";

export default function FollowerListPage() {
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
      <FollowerList userId={userId} />
    </div>
  );
}
