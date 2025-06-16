import client from '../utils/client';
import type { SearchResult } from "../types/SearchType";


interface saveUserInfosResponse {
  message: string;
}

interface CheckFirstLoginResponse {
    isFirstLogin: boolean;
}


export const saveUserInfosApi = (formData : {[key: string]: string }, token : string | null) =>  client.put<saveUserInfosResponse>('/user/saveUserInfos', {
        pseudo : formData.pseudo,
        at : formData.at,
        bio : formData.bio,
        pp : formData.pp,
        adress : formData.adress,
        birthday : formData.birthday
    }, {
        headers: {
             Authorization: `Bearer ${token}`
        }
});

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