import client from '../utils/client';

interface saveUserInfosResponse {
  message: string;
}

export const saveUserInfosApi = (formData : {[key: string]: string }, token : string | null) =>  client.post<saveUserInfosResponse>('/user/saveUserInfos', {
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