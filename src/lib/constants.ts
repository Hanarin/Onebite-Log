export const QUERY_KEYS = {
  profile: {
    all: ["profile"],
    list: ["profile", "list"],
    byId: (userId: string) => ["profile", "byId", userId],
  },
  post: {
    all: ["post"],
    list: ["post", "list"],
    userList: (userId: string) => ["post", "userList", userId],
    byId: (postId: number) => ["post", "byId", postId],
  },
  comment: {
    all: ["comment"],
    post: (postId: number) => ["comment", "post", postId],
  },
  follow: {
    all: ["follow"],
    follower: (userId: string) => ["follow", "follower", userId],
    following: (userId: string) => ["follow", "following", userId],
    isInFollow: ({
      followerId,
      followeeId,
    }: {
      followerId: string;
      followeeId: string;
    }) => ["follow", "isInFollow", followerId, followeeId],
  },
};

export const BUCKET_NAME = "uploads";
