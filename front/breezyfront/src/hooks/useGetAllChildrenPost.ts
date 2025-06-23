import { useState } from "react";
import type { PostType } from "../types/PostType";
import { findAllChildrenPost } from "../services/postService";

export function useGetAllChildrenPost() {
  const [posts, setPosts] = useState<PostType[]>([]);
  const accessToken: string | null = localStorage.getItem('accessToken');

  const fetchPosts = async (id_authentication: string) => {
    if(!accessToken) return;
    const data = await findAllChildrenPost(accessToken, id_authentication);
    setPosts(data);
  };

  return { posts, fetchPosts };
}
