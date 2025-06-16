import client from '../utils/client';
import type { profilInfos } from '../types/ProfilType';

export const getProfilInfosApi = (token : string | null) =>  client.get<profilInfos>('/profil/getProfilInfos',
   {
        headers: {
             Authorization: `Bearer ${token}`
        }
});
