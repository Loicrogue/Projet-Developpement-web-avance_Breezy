import client from '../utils/client';
import type { profilInfos } from '../types/ProfilType';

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