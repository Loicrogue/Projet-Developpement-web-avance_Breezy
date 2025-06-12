import client from '../utils/client';

interface getProfilInfosResponse {
    pseudo: string;
    at: string;
    bio: string;
    pp: string;
    adress: string;
    //birthday: string;
}

export const getProfilInfosApi = (token : string | null) =>  client.post<getProfilInfosResponse>('/profil/getProfilInfos', { },
   {
        headers: {
             Authorization: `Bearer ${token}`
        }
});
