import { useEffect, useState } from "react";
import type { PostType } from "../types/PostType";
import { findAllPost } from "../services/postService";

export function useGetAllPost() {
  const [posts, setPosts] = useState<PostType[]>([]);
  
  const fetchPosts = async () => {
    const accessToken: string | null = localStorage.getItem('accessToken');
    if(!accessToken) return;
    const data = await findAllPost(accessToken);
    setPosts(data);
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return { posts, refetch: fetchPosts }; 
}
