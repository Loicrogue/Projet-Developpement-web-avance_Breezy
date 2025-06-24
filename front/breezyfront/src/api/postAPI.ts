import type { PostType } from "../types/PostType";
import type { SearchResult } from "../types/SearchType";
import client from "../utils/client";

export const findAllPostApi = (accessToken: string) => client.get<PostType[]>('post/findAllPost', {
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json'
      }
    });

export const getPostByUserIdApi = (id:number) => client.get<PostType[]>('post/getPostByUserId', {
      params: {id:id},
      headers: {
        Authorization: 'Bearer ' +localStorage.getItem("accessToken"),
        'Content-Type': 'application/json'
      }
    });

export const findAllChildrenPostApi = (accessToken: string, id_user: string) => {
  return client.get<PostType[]>(`post/findAllChildrenPost`, {
      params: {
          id_parent: id_user
      },
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json'
      }
  });
}


export const createPostApi = (id_parent: string | null, content: string, image: File | null, accessToken: string) => {
  const formData = new FormData();
  formData.append('id_parent', id_parent ?? '');
  formData.append('content', content);
  if (image) {
    formData.append('file', image);
  }

  return client.post('post/createPost', formData, {
    headers: {
      Authorization: 'Bearer ' + accessToken,
    }
  });
};

export const searchTagsApi = (query : string) => client.get<SearchResult[]>('post/searchTags', {
    params: { query : query},
    headers: {
      Authorization: 'Bearer ' + localStorage.getItem("accessToken"),
      'Content-Type': 'application/json'
    }
});



export const findPostByIdApi = (accessToken:  string, id_user: string) => {
  return client.get<PostType>(`post/findPostById`, {
      params: {
          _id: id_user
      },
      headers: {
        Authorization: 'Bearer ' + accessToken,
        'Content-Type': 'application/json'
      }
  });
}

export const likePostApi = (postId: string, userId: string, increment: boolean, accessToken: string, at: string, pseudo: string, profilPicture: string) => {
    return client.post('post/likePost',
        {
            postId,
            userId,
            increment,
            pseudo,
            at,
            profilPicture
        },
        {
            headers: {
                Authorization: `Bearer ${accessToken}`,
                'Content-Type': 'application/json'
            }
        }
    );
};
