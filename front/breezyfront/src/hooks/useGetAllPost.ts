import { useEffect, useState } from "react";
import type { PostType } from "../types/PostType";
import { findAllPost } from "../services/postService";

export function useGetAllPost() {
  const [posts, setPosts] = useState<PostType[]>([]);

  const fetchPosts = async () => {
    const data = await findAllPost();
    setPosts(data);
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return { posts, refetch: fetchPosts }; 
}
