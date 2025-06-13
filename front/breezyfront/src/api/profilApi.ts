import client from '../utils/client';

export interface getProfilInfosResponse {
    pseudo: string;
    at: string;
    bio: string;
    pp: string;
    adress: string;
    //birthday: string;
}

export const getProfilInfosApi = (token : string | null) =>  client.get<getProfilInfosResponse>('/profil/getProfilInfos',
   {
        headers: {
             Authorization: `Bearer ${token}`
        }
});
