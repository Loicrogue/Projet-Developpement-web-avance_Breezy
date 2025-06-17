import type { PostType } from "../types/PostType";
import client from "../utils/client";

export const findAllPostApi = () => client.get<PostType[]>('post/findAllPost', {
});

export const findAllChildrenPostApi = (id_user: string) => {
  return client.get<PostType[]>(`post/findAllChildrenPost`, {
      params: {
          id_parent: id_user
      }
  });
}


export const createPostApi = (id_parent: string | null, content: string, accessToken: string) => {
    return client.post(
    'post/createPost',
    { 
      id_parent: id_parent,
      content: content },
    {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json'
      }
    }
  );
}
  
export const findPostByIdApi = (id_user: string) => {
  return client.get<PostType>(`post/findPostById`, {
      params: {
          _id: id_user
      }
  });
}


// createPostWith parent