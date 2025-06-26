import client from '../utils/client';
import type { convType, profilInfos } from '../types/ProfilType';
import type { UserType } from '../types/UserType';
import type { LinkedUser } from '../types/LinkedUserType';

export const getProfilInfosApi = (token : string | null, id: number) =>  client.get<profilInfos>('/profil/getProfilInfos',
   {
     params: {id: id}, 
     headers: {
          Authorization: `Bearer ${token}`
     }
});

export const saveProfilInfosApi = (token : string | null, formData : { [key: string]: string }) =>  client.put<profilInfos>('/profil/saveProfilInfos',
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

export const createConvApi = (targetUser : number) => client.post<convType>('profil/createConv', {targetUser} , {
    headers: {
      Authorization: 'Bearer ' + localStorage.getItem("accessToken"),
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
