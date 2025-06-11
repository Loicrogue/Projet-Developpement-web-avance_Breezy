import client from '../utils/client';

export const saveUserInfosApi = (formData : {[key: string]: string }) => {
    
    const token = localStorage.getItem('accessToken');  // Récupère le token stocké après le login
    console.log("userAPI:", formData, token);
    client.post('/user/saveUserInfos', {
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
    })
};