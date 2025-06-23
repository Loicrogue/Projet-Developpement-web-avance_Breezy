import client from '../utils/client';
import type { SearchResult } from "../types/SearchType";
import type { FormDataInfoUserPost } from '../types/FormDataPost';
import type { UserType } from '../types/UserType';
import type { LinkedUser } from '../types/LinkedUserType';


interface saveUserInfosResponse {
  message: string;
}

interface CheckFirstLoginResponse {
    isFirstLogin: boolean;
}

export const saveUserInfosApi = (formData : FormDataInfoUserPost, token : string | null) => {
    const formDataPost = new FormData();
    formDataPost.append('pseudo', formData.pseudo);
    formDataPost.append('at', formData.at);
    formDataPost.append('bio', formData.bio);
    formDataPost.append('adress', formData.adress);
    formDataPost.append('birthday', formData.birthday?.toString() || '');
    if (formData.image) {
      formDataPost.append('file', formData.image);
    }

    return client.put<saveUserInfosResponse>('/user/saveUserInfos', formDataPost, {
      headers: {
        Authorization: 'Bearer ' + token,
      }
    });
}

export const checkIfFirstLoginApi = (token : string | null) =>  client.get<CheckFirstLoginResponse>('/user/checkIfFirstLogin', 
  {
    headers: {
          Authorization: `Bearer ${token}`
    }
});

export const searchUsersApi = (query: string, token : string | null) => client.get<SearchResult[]>(`/user/searchUsers`, {
  params: { query : query },
  headers: {
          Authorization: `Bearer ${token}`
    }
});

export const decodeTokenApi = (token : string | null) => client.get<UserType>(`/user/decodeToken`, {
  headers: {
          Authorization: `Bearer ${token}`
    }
});

