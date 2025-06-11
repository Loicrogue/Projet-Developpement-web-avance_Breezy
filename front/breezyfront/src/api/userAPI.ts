import client from '../utils/client';

export const saveUserInfosApi = (formData : {[key: string]: string }, id_authentication) => client.post('/user/saveUserInfos', {
    id_authentication : id_authentication,
    pseudo : formData.pseudo,
    at : formData.at,
    bio : formData.bio,
    pp : formData.pp,
    adress : formData.adress,
    birthday : formData.birthday,
});