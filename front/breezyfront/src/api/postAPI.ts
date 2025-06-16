import type { Post } from "../types/PostType";
import client from "../utils/client";

export const findAllPostApi = () => client.get<Post[]>('post/findAllPost', {
});

export const getPostByUserIdApi = () => client.get<Post[]>('post/findPostByUserId', {
      headers: {
        Authorization: 'Bearer ' +localStorage.getItem("accessToken"),
        'Content-Type': 'application/json'
      }
    });

export const createPostApi = (content: string) =>
  client.post(
    'post/createPost',
    { content: content },
    {
      headers: {
        Authorization: 'Bearer ' +localStorage.getItem("accessToken"),
        'Content-Type': 'application/json'
      }
    }
  );

