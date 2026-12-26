import { supabase } from "@/lib/supabase";

export async function fetchFollowings(userId: string) {
  const { data, error } = await supabase
    .from("follow")
    .select("*, following: profile!followee_id (*)")
    .eq("follower_id", userId)
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data;
}

export async function fetchFollowers(userId: string) {
  const { data, error } = await supabase
    .from("follow")
    .select("*, follower: profile!follower_id (*)")
    .eq("followee_id", userId)
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data;
}

export async function fetchIsInFollow({
  follower_id,
  followee_id,
}: {
  follower_id: string;
  followee_id: string;
}) {
  const filters = {
    follower_id,
    followee_id,
  };
  const { data, error } = await supabase
    .from("follow")
    .select("*")
    .match(filters)
    .maybeSingle();

  if (error) throw error;
  return data !== null;
}

export async function createFollow({
  follower_id,
  followee_id,
}: {
  follower_id: string;
  followee_id: string;
}) {
  const { data, error } = await supabase
    .from("follow")
    .insert({
      follower_id,
      followee_id,
    })
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function deleteFollow({
  follower_id,
  followee_id,
}: {
  follower_id: string;
  followee_id: string;
}) {
  const filters = {
    follower_id,
    followee_id,
  };

  const { data, error } = await supabase
    .from("follow")
    .delete()
    .match(filters)
    .select()
    .single();

  if (error) throw error;
  return data;
}
