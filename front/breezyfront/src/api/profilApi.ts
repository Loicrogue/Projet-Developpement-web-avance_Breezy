import client from '../utils/client';
import type { profilInfos } from '../types/ProfilType';
import type { UserType } from '../types/UserType';
import type { LinkedUser } from '../types/LinkedUserType';

export interface getProfilInfosResponse {
    pseudo: string;
    at: string;
    bio: string;
    pp: string;
    nbSubcriber: number;
    nbFollower: number;
    followers: string[];
    conversations: string[];
}

export const getProfilInfosApi = (token : string | null, id: number) =>  client.get<profilInfos>('/profil/getProfilInfos',
   {
     params: {id: id}, 
     headers: {
          Authorization: `Bearer ${token}`
     }
});

export const updateProfilApi = (token : string | null, formData : { [key: string]: string }) =>  client.put<profilInfos>('/profil/updateProfil',
     {
          pseudo: formData.pseudo,
          at: formData.at,
          bio: formData.bio,
          pp: formData.pp,
          nbFollower: formData.nbFollower,
          nbSubcriber: formData.nbSubcriber,
          followers: formData.followers,
          conversations: formData.conversations
     }, {
     headers: {
          Authorization: `Bearer ${token}`
     }
});

export const subscribeApi = (connectedUser: UserType | undefined, creator: LinkedUser | undefined, token: string | null) => client.post<UserType>(`/profil/subscribe`,
  {
    connectedUser: connectedUser,
    creator: creator,
  },
  {
  headers: {
          Authorization: `Bearer ${token}`
    }
  }
);

export const getListSubscribersApi = (id_authentication: number, token: string | null) => client.get<UserType[]>(`/profil/getListSubscribers`, {
  params: {
     id_authentication: id_authentication
  }, 
  headers: {
     Authorization: `Bearer ${token}`
  }
});
