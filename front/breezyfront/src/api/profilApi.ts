import client from '../utils/client';
import type { convType, profilInfos } from '../types/ProfilType';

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

export const createConvApi = (targetUser : number) => client.post<convType>('profil/createConv', {targetUser} , {
    headers: {
      Authorization: 'Bearer ' + localStorage.getItem("accessToken"),
    }
});