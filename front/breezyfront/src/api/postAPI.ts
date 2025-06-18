import type { Post } from "../types/PostType";
import type { SearchResult } from "../types/SearchType";
import client from "../utils/client";

export const findAllPostApi = () => client.get<Post[]>('post/findAllPost', {
});

export const getPostByUserIdApi = (id:number) => client.get<Post[]>('post/getPostByUserId', {
      params: {id:id},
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

export const searchTagsApi = (query : string) => client.get<SearchResult[]>('post/searchTags', {
      params: { query : query},
      headers: {
        Authorization: 'Bearer ' + localStorage.getItem("accessToken"),
        'Content-Type': 'application/json'
      }
    });