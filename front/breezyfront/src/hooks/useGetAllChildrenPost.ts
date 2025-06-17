import { useState } from "react";
import type { PostType } from "../types/PostType";
import { findAllChildrenPost } from "../services/postService";

export function useGetAllChildrenPost() {
  const [posts, setPosts] = useState<PostType[]>([]);

  const fetchPosts = async (id_user: string) => {
    const data = await findAllChildrenPost(id_user);
    setPosts(data);
  };

  return { posts, fetchPosts };
}
