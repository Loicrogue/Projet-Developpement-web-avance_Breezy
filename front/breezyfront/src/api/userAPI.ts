import client from '../utils/client';

export const saveUserInfosApi = (formData : {[key: string]: string }) => client.post('/user/saveUserInfos', {
    pseudo : formData.pseudo,
    at : formData.at,
    bio : formData.bio,
    pp : formData.pp,
    adress : formData.adress,
    birthday : formData.birthday,
});